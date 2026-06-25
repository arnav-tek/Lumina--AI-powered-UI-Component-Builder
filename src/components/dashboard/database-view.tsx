"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Database, 
  Plus, 
  Key, 
  Trash2, 
  Code,
  FileSpreadsheet,
  Link
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Field {
  name: string;
  type: "String" | "Int" | "Boolean" | "DateTime" | "Relation";
  isId?: boolean;
  isNullable?: boolean;
  relationTable?: string;
}

interface Table {
  name: string;
  fields: Field[];
}

export function DatabaseView() {
  const [tables, setTables] = React.useState<Table[]>([
    {
      name: "User",
      fields: [
        { name: "id", type: "String", isId: true },
        { name: "email", type: "String" },
        { name: "name", type: "String", isNullable: true },
        { name: "createdAt", type: "DateTime" }
      ]
    },
    {
      name: "Pipeline",
      fields: [
        { name: "id", type: "String", isId: true },
        { name: "name", type: "String" },
        { name: "status", type: "String" },
        { name: "userId", type: "Relation", relationTable: "User" },
        { name: "createdAt", type: "DateTime" }
      ]
    },
    {
      name: "AuditLog",
      fields: [
        { name: "id", type: "String", isId: true },
        { name: "action", type: "String" },
        { name: "pipelineId", type: "Relation", relationTable: "Pipeline" },
        { name: "timestamp", type: "DateTime" }
      ]
    }
  ]);

  // Form states for creating new tables
  const [newTableName, setNewTableName] = React.useState("");
  const [newFieldName, setNewFieldName] = React.useState("");
  const [newFieldType, setNewFieldType] = React.useState<Field["type"]>("String");
  const [newFieldRelation, setNewFieldRelation] = React.useState("User");
  const [currentFields, setCurrentFields] = React.useState<Field[]>([
    { name: "id", type: "String", isId: true }
  ]);

  const [activeTab, setActiveTab] = React.useState<"designer" | "prisma" | "sql">("designer");
  const [selectedTable, setSelectedTable] = React.useState<string | null>("User");

  const handleAddField = () => {
    if (!newFieldName.trim()) return;
    const field: Field = {
      name: newFieldName.trim(),
      type: newFieldType
    };
    if (newFieldType === "Relation") {
      field.relationTable = newFieldRelation;
    }
    setCurrentFields(prev => [...prev, field]);
    setNewFieldName("");
  };

  const handleRemoveField = (idx: number) => {
    setCurrentFields(prev => prev.filter((_, i) => i !== idx));
  };

  const handleCreateTable = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTableName.trim() || currentFields.length === 0) return;
    
    const newTable: Table = {
      name: newTableName.trim(),
      fields: currentFields
    };

    setTables(prev => [...prev, newTable]);
    setNewTableName("");
    setCurrentFields([{ name: "id", type: "String", isId: true }]);
    setSelectedTable(newTable.name);
  };

  const handleDeleteTable = (tableName: string) => {
    setTables(prev => prev.filter(t => t.name !== tableName));
    if (selectedTable === tableName) setSelectedTable(null);
  };

  // Generate Prisma code block
  const generatePrismaSchema = () => {
    let schema = `datasource db {\n  provider = "postgresql"\n  url      = env("DATABASE_URL")\n}\n\ngenerator client {\n  provider = "prisma-client-js"\n}\n\n`;

    tables.forEach(table => {
      schema += `model ${table.name} {\n`;
      table.fields.forEach(f => {
        let typeStr: string = f.type;
        if (f.type === "Relation") {
          typeStr = f.relationTable || "String";
        }
        
        let decorators = "";
        if (f.isId) decorators = " @id @default(uuid())";
        if (f.isNullable) typeStr += "?";

        // If relation, add prisma relation fields
        if (f.type === "Relation") {
          const foreignKey = `${f.name.toLowerCase()}Id`;
          schema += `  ${f.name} ${typeStr} @relation(fields: [${foreignKey}], references: [id])\n`;
          schema += `  ${foreignKey} String\n`;
        } else {
          schema += `  ${f.name.padEnd(12)} ${typeStr}${decorators}\n`;
        }
      });
      schema += `}\n\n`;
    });

    return schema;
  };

  // Generate SQL code block
  const generateSQLSchema = () => {
    let sql = "";
    tables.forEach(table => {
      sql += `CREATE TABLE "${table.name}" (\n`;
      const sqlFields: string[] = [];
      table.fields.forEach(f => {
        let sqlFieldStr = `  "${f.name}" `;
        if (f.isId) {
          sqlFieldStr += `VARCHAR(255) PRIMARY KEY`;
        } else if (f.type === "Relation") {
          sqlFieldStr += `VARCHAR(255) REFERENCES "${f.relationTable}"("id") ON DELETE CASCADE`;
        } else if (f.type === "Int") {
          sqlFieldStr += `INTEGER`;
        } else if (f.type === "Boolean") {
          sqlFieldStr += `BOOLEAN DEFAULT FALSE`;
        } else if (f.type === "DateTime") {
          sqlFieldStr += `TIMESTAMP DEFAULT CURRENT_TIMESTAMP`;
        } else {
          sqlFieldStr += `VARCHAR(255)`;
        }
        if (!f.isNullable && !f.isId) sqlFieldStr += " NOT NULL";
        sqlFields.push(sqlFieldStr);
      });
      sql += sqlFields.join(",\n");
      sql += `\n);\n\n`;
    });
    return sql;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Database Schema Designer
          </h1>
          <p className="text-sm text-muted-foreground">
            Model relational structures and automatically output production-grade Prisma models and SQL migrations.
          </p>
        </div>
        <div className="flex items-center gap-1.5 border border-border/40 bg-card rounded-lg p-0.5">
          {(["designer", "prisma", "sql"] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={cn(
                "px-3 py-1.5 text-xs font-semibold rounded-md capitalize transition-colors cursor-pointer",
                activeTab === tab 
                  ? "bg-indigo-600 text-white shadow-sm" 
                  : "text-muted-foreground hover:text-foreground hover:bg-accent/40"
              )}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeTab === "designer" ? (
          <motion.div
            key="designer"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Left Col: Table list & Creation Panel (1 Span) */}
            <div className="lg:col-span-1 space-y-6">
              {/* Table List Card */}
              <div className="bg-card border border-border/40 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <Database className="h-4 w-4 text-indigo-400" />
                  <h2 className="text-sm font-semibold text-foreground">Active Tables</h2>
                </div>

                <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
                  {tables.map(table => (
                    <div
                      key={table.name}
                      onClick={() => setSelectedTable(table.name)}
                      className={cn(
                        "flex items-center justify-between p-2.5 rounded-lg border cursor-pointer transition-all hover:scale-[1.01]",
                        selectedTable === table.name
                          ? "bg-indigo-500/5 border-indigo-500 text-indigo-400"
                          : "border-border/40 hover:border-border text-slate-300"
                      )}
                    >
                      <div className="flex items-center gap-2">
                        <FileSpreadsheet className="h-4 w-4" />
                        <span className="text-xs font-bold font-mono">{table.name}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <span className="text-[10px] text-muted-foreground bg-slate-900 px-2 py-0.5 rounded border border-border/30">
                          {table.fields.length} fields
                        </span>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteTable(table.name);
                          }}
                          className="p-1 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                  {tables.length === 0 && (
                    <p className="text-xs text-muted-foreground text-center py-4">No tables defined yet.</p>
                  )}
                </div>
              </div>

              {/* Table Creator Card */}
              <div className="bg-card border border-border/40 rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                  <Plus className="h-4 w-4 text-indigo-400" />
                  <h2 className="text-sm font-semibold text-foreground">Create New Table</h2>
                </div>

                <form onSubmit={handleCreateTable} className="space-y-4">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-300 uppercase tracking-wider mb-1">Table Name</label>
                    <input
                      type="text"
                      placeholder="e.g. Post, Comment, Task"
                      value={newTableName}
                      onChange={(e) => setNewTableName(e.target.value)}
                      className="h-9 w-full rounded-lg border border-border/40 bg-card px-3 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-indigo-500 transition-all font-mono"
                    />
                  </div>

                  {/* Fields list in new table */}
                  <div className="border border-border/30 rounded-lg p-3 bg-slate-950/20">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2">Pending Fields</p>
                    <div className="space-y-1.5 max-h-[140px] overflow-y-auto mb-3">
                      {currentFields.map((f, idx) => (
                        <div key={idx} className="flex items-center justify-between text-[11px] bg-slate-900 border border-border/20 px-2 py-1 rounded">
                          <span className="font-mono text-slate-300">
                            {f.name} <span className="text-slate-500">({f.type === "Relation" ? `Relation -> ${f.relationTable}` : f.type})</span>
                          </span>
                          {!f.isId && (
                            <button
                              type="button"
                              onClick={() => handleRemoveField(idx)}
                              className="text-slate-500 hover:text-rose-400 p-0.5"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Add Field Inputs */}
                    <div className="grid grid-cols-2 gap-2 mb-2">
                      <input
                        type="text"
                        placeholder="Field name"
                        value={newFieldName}
                        onChange={(e) => setNewFieldName(e.target.value)}
                        className="h-8 rounded border border-border/40 bg-card px-2 text-[10px] focus:outline-none focus:ring-1 focus:ring-indigo-500 font-mono"
                      />
                      <select
                        value={newFieldType}
                        onChange={(e) => setNewFieldType(e.target.value as Field["type"])}
                        className="h-8 rounded border border-border/40 bg-card px-1.5 text-[10px] focus:outline-none"
                      >
                        <option value="String">String</option>
                        <option value="Int">Int</option>
                        <option value="Boolean">Boolean</option>
                        <option value="DateTime">DateTime</option>
                        <option value="Relation">Relation</option>
                      </select>
                    </div>

                    {newFieldType === "Relation" && (
                      <div className="mb-2">
                        <label className="block text-[9px] font-semibold text-slate-400 mb-0.5">Relation Target Table</label>
                        <select
                          value={newFieldRelation}
                          onChange={(e) => setNewFieldRelation(e.target.value)}
                          className="h-8 w-full rounded border border-border/40 bg-card px-1.5 text-[10px]"
                        >
                          {tables.map(t => (
                            <option key={t.name} value={t.name}>{t.name}</option>
                          ))}
                        </select>
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={handleAddField}
                      className="w-full h-8 rounded border border-indigo-500/20 bg-indigo-500/5 hover:bg-indigo-500/10 text-indigo-400 font-semibold text-xs transition-colors flex items-center justify-center gap-1"
                    >
                      <Plus className="h-3 w-3" />
                      <span>Add Field</span>
                    </button>
                  </div>

                  <button
                    type="submit"
                    className="w-full h-9 rounded-lg bg-indigo-600 hover:bg-indigo-700 font-semibold text-xs text-white transition-all shadow-md shadow-indigo-600/15"
                  >
                    Create Table
                  </button>
                </form>
              </div>
            </div>

            {/* Right Cols: Visual Diagram & Schema inspector (2 Spans) */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Schema Inspector Card */}
              {selectedTable && (
                <div className="bg-card border border-border/40 rounded-xl p-5 shadow-sm flex-1 flex flex-col min-h-[350px]">
                  <div className="flex items-center justify-between border-b border-border/40 pb-3 mb-4">
                    <div className="flex items-center gap-2">
                      <FileSpreadsheet className="h-5 w-5 text-indigo-400" />
                      <h2 className="text-sm font-bold text-foreground font-mono">{selectedTable} Table Details</h2>
                    </div>
                    <span className="text-[10px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded font-mono">
                      Mapped to DB
                    </span>
                  </div>

                  <div className="flex-1 overflow-x-auto">
                    <table className="w-full text-left text-xs border-collapse">
                      <thead>
                        <tr className="border-b border-border/30 text-muted-foreground uppercase font-bold text-[9px] tracking-wider">
                          <th className="pb-2">Field Name</th>
                          <th className="pb-2">Data Type</th>
                          <th className="pb-2">Constraints</th>
                        </tr>
                      </thead>
                      <tbody>
                        {tables.find(t => t.name === selectedTable)?.fields.map((field) => (
                          <tr key={field.name} className="border-b border-border/10 hover:bg-slate-900/10 transition-colors">
                            <td className="py-2.5 font-semibold font-mono text-slate-300 flex items-center gap-1.5">
                              {field.isId && <Key className="h-3 w-3 text-indigo-400" />}
                              <span>{field.name}</span>
                            </td>
                            <td className="py-2.5 font-mono text-indigo-400">
                              {field.type === "Relation" ? `Relation -> ${field.relationTable}` : field.type}
                            </td>
                            <td className="py-2.5 text-slate-400">
                              {field.isId ? (
                                <span className="text-[9px] font-bold text-indigo-400 bg-indigo-500/10 border border-indigo-500/20 px-1.5 py-0.5 rounded">
                                  PK (UUID)
                                </span>
                              ) : field.type === "Relation" ? (
                                <span className="text-[9px] font-bold text-purple-400 bg-purple-500/10 border border-purple-500/20 px-1.5 py-0.5 rounded flex items-center gap-0.5 w-fit">
                                  <Link className="h-2.5 w-2.5" />
                                  <span>FK</span>
                                </span>
                              ) : field.isNullable ? (
                                <span className="text-[9px] text-slate-500">Nullable</span>
                              ) : (
                                <span className="text-[9px] text-slate-400 font-bold bg-slate-800 px-1.5 py-0.5 rounded">
                                  NOT NULL
                                </span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* SVG connectors simulation of the visual connections */}
                  <div className="border border-border/30 rounded-lg p-3 bg-slate-950/20 mt-4 relative min-h-[140px] flex items-center justify-around overflow-hidden">
                    <div className="absolute inset-0 bg-radial-glow opacity-25 pointer-events-none" />
                    
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M 120,60 Q 200,90 120,120" stroke="rgba(99, 102, 241, 0.4)" strokeWidth="1.5" fill="none" strokeDasharray="3,3" />
                      <circle cx="120" cy="60" r="3" fill="#6366f1" />
                      <circle cx="120" cy="120" r="3" fill="#a78bfa" />
                    </svg>

                    <div className="flex justify-around w-full gap-4 z-10">
                      {[
                        { name: "User", color: "indigo" },
                        { name: "Pipeline", color: "purple" }
                      ].map(box => (
                        <div key={box.name} className="rounded-lg border border-border bg-card p-3 w-32 shadow-lg">
                          <p className="text-[10px] font-bold font-mono text-center mb-1 text-foreground border-b border-border/30 pb-0.5">{box.name}</p>
                          <p className="text-[9px] text-slate-500 font-mono text-center">id: String</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="bg-card border border-border/40 rounded-xl flex flex-col overflow-hidden relative shadow-sm"
          >
            {/* Code view header */}
            <div className="flex h-12 items-center justify-between px-4 border-b border-border/40 bg-slate-950/25">
              <div className="flex items-center gap-2">
                <Code className="h-4 w-4 text-indigo-400" />
                <span className="text-xs font-semibold text-foreground font-mono">
                  {activeTab === "prisma" ? "schema.prisma" : "migration.sql"}
                </span>
              </div>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => {
                    const text = activeTab === "prisma" ? generatePrismaSchema() : generateSQLSchema();
                    navigator.clipboard.writeText(text);
                  }}
                  className="flex items-center gap-1 rounded bg-indigo-600/10 hover:bg-indigo-600/20 border border-indigo-500/20 px-2.5 py-1 text-xs font-bold text-indigo-400 cursor-pointer transition-colors"
                >
                  Copy Schema
                </button>
              </div>
            </div>

            {/* Code Block Content */}
            <pre className="p-5 font-mono text-xs overflow-auto bg-slate-950 text-slate-300 min-h-[420px] max-h-[500px]">
              <code>
                {activeTab === "prisma" ? generatePrismaSchema() : generateSQLSchema()}
              </code>
            </pre>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
