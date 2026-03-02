import { useState } from "react";

const COLORS = {
  bg: "#0B0F1A",
  bgCard: "#111827",
  bgHover: "#1A2235",
  border: "#1E293B",
  borderAccent: "#334155",
  text: "#E2E8F0",
  textMuted: "#94A3B8",
  textDim: "#64748B",
  accent1: "#3B82F6",
  accent2: "#8B5CF6",
  accent3: "#06B6D4",
  accent4: "#10B981",
  accent5: "#F59E0B",
  accent6: "#EF4444",
  accent7: "#EC4899",
  white: "#FFFFFF",
  gradientBlue: "linear-gradient(135deg, #3B82F6 0%, #1D4ED8 100%)",
  gradientPurple: "linear-gradient(135deg, #8B5CF6 0%, #6D28D9 100%)",
  gradientCyan: "linear-gradient(135deg, #06B6D4 0%, #0891B2 100%)",
  gradientGreen: "linear-gradient(135deg, #10B981 0%, #059669 100%)",
  gradientAmber: "linear-gradient(135deg, #F59E0B 0%, #D97706 100%)",
  gradientRed: "linear-gradient(135deg, #EF4444 0%, #DC2626 100%)",
};

const layers = [
  {
    id: "human",
    label: "Human Oversight & Interaction Layer",
    color: COLORS.accent1,
    gradient: COLORS.gradientBlue,
    icon: "👤",
    description: "The decisional boundary where humans retain authority over critical approvals, escalations, and strategic direction. Agent outputs surface here for review before irreversible actions.",
    components: [
      { name: "Approval Workflows", desc: "Graduated human-in-the-loop gates for high-risk agent actions" },
      { name: "Escalation Interface", desc: "Real-time dashboards for exception handling and edge case resolution" },
      { name: "Agent Observatory", desc: "Unified visibility into all agent activity, decisions, and state" },
      { name: "Workflow Designer", desc: "Visual canvas for defining and modifying agent orchestration flows" },
    ],
  },
  {
    id: "governance",
    label: "Governance Engine",
    color: COLORS.accent6,
    gradient: COLORS.gradientRed,
    icon: "🛡",
    description: "The policy enforcement layer that governs AI use, data handling, and agent behavior. Three pillars — AI Governance, Data Governance, and Agent Governance — operate as interconnected constraint systems.",
    components: [
      { name: "AI Governance", desc: "Model selection policies, prompt standards, output validation, acceptable use boundaries" },
      { name: "Data Governance", desc: "Classification, lineage tracking, PII protection, data egress controls, retention policies" },
      { name: "Agent Governance", desc: "Agent lifecycle mgmt, permission scoping, behavioral monitoring, identity & access control" },
      { name: "Policy Engine", desc: "Declarative rule evaluation across all three pillars with real-time enforcement" },
    ],
  },
  {
    id: "orchestration",
    label: "Orchestration Gateway",
    color: COLORS.accent2,
    gradient: COLORS.gradientPurple,
    icon: "⚙",
    description: "The central nervous system. Manages agent provisioning, task routing, state management, inter-agent communication, and workflow execution. The enterprise equivalent of OpenClaw's Gateway architecture.",
    components: [
      { name: "Agent Router", desc: "Binding-based routing of tasks to specialized agents by capability match" },
      { name: "State Manager", desc: "Persistent session state, context windows, and cross-agent shared memory" },
      { name: "Task Orchestrator", desc: "DAG-based workflow execution with parallel fanout, sequential chains, and retry logic" },
      { name: "Message Bus", desc: "Inter-agent pub/sub communication for coordination and handoff protocols" },
    ],
  },
  {
    id: "agents",
    label: "Specialized Agent Fleet",
    color: COLORS.accent3,
    gradient: COLORS.gradientCyan,
    icon: "🤖",
    description: "Isolated, purpose-built agents each operating in their own workspace with independent memory, auth profiles, and tooling. Agents range from lightweight task executors to complex reasoning systems.",
    components: [
      { name: "Analysis Agents", desc: "Data analysis, trend detection, anomaly identification, report generation" },
      { name: "Communication Agents", desc: "Drafting, summarization, translation, stakeholder correspondence" },
      { name: "Compliance Agents", desc: "Regulatory validation, policy checking, contract review, risk scoring" },
      { name: "Operations Agents", desc: "Workflow automation, scheduling, resource allocation, system integration" },
    ],
  },
  {
    id: "knowledge",
    label: "Ontology & Knowledge Layer",
    color: COLORS.accent4,
    gradient: COLORS.gradientGreen,
    icon: "🧠",
    description: "The shared reasoning substrate. A structured semantic model of enterprise data, relationships, and business rules that enables agents to reason reliably over organizational knowledge rather than raw data.",
    components: [
      { name: "Enterprise Ontology", desc: "Formal domain models defining entities, relationships, and business semantics" },
      { name: "Knowledge Graph", desc: "Connected data fabric linking customers, products, processes, and organizational context" },
      { name: "Reasoning Engine", desc: "Inference capabilities for logical deduction across the ontology" },
      { name: "Context Assembler", desc: "Dynamic retrieval and packaging of relevant knowledge for agent consumption" },
    ],
  },
  {
    id: "integration",
    label: "Governed Integration Layer",
    color: COLORS.accent5,
    gradient: COLORS.gradientAmber,
    icon: "🔌",
    description: "Secure, policy-enforced connections to enterprise systems. Every data access and action passes through API gateways with authentication, rate limiting, and audit logging.",
    components: [
      { name: "API Gateway", desc: "Authenticated, rate-limited access to all enterprise system endpoints" },
      { name: "Data Connectors", desc: "CRM, ERP, HRIS, finance systems, document stores, communication platforms" },
      { name: "Action Executors", desc: "Controlled write-back to systems with approval chains for destructive operations" },
      { name: "Event Streams", desc: "Real-time event ingestion from enterprise systems triggering agent workflows" },
    ],
  },
  {
    id: "observability",
    label: "Observability & Compliance Layer",
    color: COLORS.accent7,
    gradient: "linear-gradient(135deg, #EC4899 0%, #DB2777 100%)",
    icon: "📊",
    description: "Comprehensive capture of every agent action, data access, and decision for audit trails, explainability, and regulatory compliance. Supports SOC 2, ISO 27001, and industry-specific requirements.",
    components: [
      { name: "Audit Trail", desc: "Immutable log of every agent action, decision, and data access with timestamps" },
      { name: "Explainability Engine", desc: "Trace-back from any agent output to the reasoning chain and data sources" },
      { name: "Compliance Reporter", desc: "Automated evidence collection for SOC 2, ISO 27001, GDPR, HIPAA frameworks" },
      { name: "Performance Analytics", desc: "Agent efficiency metrics, SLA tracking, cost attribution, drift detection" },
    ],
  },
];

const crossCutting = [
  { name: "Security", items: ["Zero-trust agent auth", "PII classification", "Data egress controls", "Secrets management", "Encryption at rest/transit"] },
  { name: "Identity", items: ["Agent identity mgmt", "Human IAM integration", "Permission scoping", "Session isolation", "Credential rotation"] },
];

function LayerCard({ layer, isExpanded, onToggle, index }) {
  return (
    <div
      onClick={onToggle}
      style={{
        background: isExpanded ? COLORS.bgHover : COLORS.bgCard,
        border: `1px solid ${isExpanded ? layer.color + "66" : COLORS.border}`,
        borderRadius: 12,
        padding: "16px 20px",
        cursor: "pointer",
        transition: "all 0.3s ease",
        position: "relative",
        overflow: "hidden",
        animationDelay: `${index * 60}ms`,
      }}
    >
      {/* Accent bar */}
      <div style={{
        position: "absolute",
        left: 0,
        top: 0,
        bottom: 0,
        width: 4,
        background: layer.gradient,
        borderRadius: "12px 0 0 12px",
      }} />

      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span style={{ fontSize: 20 }}>{layer.icon}</span>
          <div>
            <div style={{
              fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
              fontSize: 13,
              fontWeight: 700,
              color: layer.color,
              letterSpacing: "0.05em",
              textTransform: "uppercase",
            }}>
              {layer.label}
            </div>
          </div>
        </div>
        <span style={{
          color: COLORS.textDim,
          fontSize: 18,
          transition: "transform 0.3s ease",
          transform: isExpanded ? "rotate(180deg)" : "rotate(0deg)",
          display: "inline-block",
        }}>
          ▾
        </span>
      </div>

      {isExpanded && (
        <div style={{ marginTop: 12 }}>
          <p style={{
            fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif",
            fontSize: 13,
            color: COLORS.textMuted,
            lineHeight: 1.6,
            margin: "0 0 16px 0",
            paddingLeft: 32,
          }}>
            {layer.description}
          </p>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 10,
            paddingLeft: 32,
          }}>
            {layer.components.map((comp, i) => (
              <div key={i} style={{
                background: COLORS.bg,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 8,
                padding: "10px 14px",
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
                  fontSize: 11,
                  fontWeight: 600,
                  color: COLORS.text,
                  marginBottom: 4,
                }}>
                  {comp.name}
                </div>
                <div style={{
                  fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif",
                  fontSize: 11,
                  color: COLORS.textDim,
                  lineHeight: 1.45,
                }}>
                  {comp.desc}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function FlowArrow({ fromColor, toColor }) {
  return (
    <div style={{
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      height: 24,
      position: "relative",
    }}>
      <div style={{
        width: 2,
        height: "100%",
        background: `linear-gradient(to bottom, ${fromColor}44, ${toColor}44)`,
      }} />
      <div style={{
        position: "absolute",
        bottom: 0,
        width: 0,
        height: 0,
        borderLeft: "5px solid transparent",
        borderRight: "5px solid transparent",
        borderTop: `6px solid ${toColor}66`,
      }} />
      <div style={{
        position: "absolute",
        top: 0,
        width: 0,
        height: 0,
        borderLeft: "5px solid transparent",
        borderRight: "5px solid transparent",
        borderBottom: `6px solid ${fromColor}66`,
      }} />
    </div>
  );
}

export default function ReferenceArchitecture() {
  const [expanded, setExpanded] = useState(new Set(["orchestration"]));

  const toggle = (id) => {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const expandAll = () => setExpanded(new Set(layers.map((l) => l.id)));
  const collapseAll = () => setExpanded(new Set());

  return (
    <div style={{
      background: COLORS.bg,
      minHeight: "100vh",
      padding: "40px 24px",
      fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif",
    }}>
      <link href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@300;400;500;600;700&family=Space+Grotesk:wght@700&display=swap" rel="stylesheet" />

      <div style={{ maxWidth: 780, margin: "0 auto" }}>
        {/* Header */}
        <div style={{ marginBottom: 36 }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            fontWeight: 600,
            color: COLORS.accent2,
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            marginBottom: 8,
          }}>
            Reference Architecture
          </div>
          <h1 style={{
            fontFamily: "'IBM Plex Sans', sans-serif",
            fontSize: 28,
            fontWeight: 700,
            color: COLORS.white,
            margin: "0 0 8px 0",
            lineHeight: 1.2,
          }}>
            Enterprise Multi-Agent Orchestration Platform
          </h1>
          <p style={{
            fontSize: 14,
            color: COLORS.textMuted,
            margin: 0,
            lineHeight: 1.6,
            maxWidth: 620,
          }}>
            A layered architecture for running autonomous AI agent workloads at enterprise scale with governance, security, compliance, and explainability built in — not bolted on.
          </p>

          <div style={{ display: "flex", gap: 8, marginTop: 16 }}>
            <button
              onClick={expandAll}
              style={{
                background: "transparent",
                border: `1px solid ${COLORS.borderAccent}`,
                color: COLORS.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                padding: "6px 14px",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              style={{
                background: "transparent",
                border: `1px solid ${COLORS.borderAccent}`,
                color: COLORS.textMuted,
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                padding: "6px 14px",
                borderRadius: 6,
                cursor: "pointer",
              }}
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Architecture Stack */}
        <div style={{ display: "flex", gap: 0 }}>
          {/* Main column */}
          <div style={{ flex: 1 }}>
            {layers.map((layer, i) => (
              <div key={layer.id}>
                <LayerCard
                  layer={layer}
                  isExpanded={expanded.has(layer.id)}
                  onToggle={() => toggle(layer.id)}
                  index={i}
                />
                {i < layers.length - 1 && (
                  <FlowArrow
                    fromColor={layer.color}
                    toColor={layers[i + 1].color}
                  />
                )}
              </div>
            ))}
          </div>

          {/* Cross-cutting sidebar */}
          <div style={{
            width: 140,
            marginLeft: 16,
            display: "flex",
            flexDirection: "column",
            gap: 12,
            paddingTop: 0,
          }}>
            {crossCutting.map((cc, i) => (
              <div key={i} style={{
                flex: 1,
                background: COLORS.bgCard,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 12,
                padding: "14px 12px",
                display: "flex",
                flexDirection: "column",
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fontWeight: 700,
                  color: COLORS.textMuted,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  marginBottom: 10,
                  textAlign: "center",
                }}>
                  {cc.name}
                </div>
                <div style={{
                  writingMode: "horizontal-tb",
                  display: "flex",
                  flexDirection: "column",
                  gap: 6,
                  flex: 1,
                }}>
                  {cc.items.map((item, j) => (
                    <div key={j} style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: 9,
                      color: COLORS.textDim,
                      background: COLORS.bg,
                      border: `1px solid ${COLORS.border}`,
                      borderRadius: 4,
                      padding: "5px 8px",
                      textAlign: "center",
                      lineHeight: 1.3,
                    }}>
                      {item}
                    </div>
                  ))}
                </div>
                {/* Vertical connector line */}
                <div style={{
                  position: "relative",
                  display: "flex",
                  justifyContent: "center",
                  marginTop: 8,
                }}>
                  <div style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 8,
                    color: COLORS.textDim,
                    letterSpacing: "0.1em",
                    textTransform: "uppercase",
                  }}>
                    cross-cutting
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Data Flow Legend */}
        <div style={{
          marginTop: 28,
          background: COLORS.bgCard,
          border: `1px solid ${COLORS.border}`,
          borderRadius: 12,
          padding: "16px 20px",
        }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 10,
            fontWeight: 700,
            color: COLORS.textMuted,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 12,
          }}>
            Key Architecture Principles
          </div>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr 1fr",
            gap: 10,
          }}>
            {[
              { icon: "↕", title: "Bidirectional Flow", desc: "Every layer communicates up and down — agents escalate to humans, governance constrains agents, observability spans all layers" },
              { icon: "⊘", title: "Zero Trust", desc: "Every agent action is authenticated, authorized, and audited. No implicit trust between layers or agents" },
              { icon: "◎", title: "Ontology-Grounded", desc: "Agents reason over structured semantic models, not raw data — ensuring consistency, auditability, and explainability" },
              { icon: "⟲", title: "Governance by Default", desc: "Policy enforcement is embedded in the orchestration path, not applied after the fact as a compliance checkbox" },
              { icon: "⧖", title: "Human-in-the-Loop", desc: "Graduated autonomy — agents handle routine decisions, humans approve high-stakes actions through defined escalation paths" },
              { icon: "◈", title: "Agent Isolation", desc: "Each agent operates in its own workspace with independent memory, auth, and permissions — no cross-contamination by default" },
            ].map((p, i) => (
              <div key={i} style={{
                background: COLORS.bg,
                border: `1px solid ${COLORS.border}`,
                borderRadius: 8,
                padding: "10px 12px",
              }}>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 14,
                  color: COLORS.accent2,
                  marginBottom: 4,
                }}>
                  {p.icon}
                </div>
                <div style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 10,
                  fontWeight: 600,
                  color: COLORS.text,
                  marginBottom: 4,
                }}>
                  {p.title}
                </div>
                <div style={{
                  fontFamily: "'IBM Plex Sans', sans-serif",
                  fontSize: 10,
                  color: COLORS.textDim,
                  lineHeight: 1.45,
                }}>
                  {p.desc}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div style={{
          marginTop: 20,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "0 4px",
        }}>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9,
            color: COLORS.textDim,
            letterSpacing: "0.05em",
          }}>
            Enterprise Multi-Agent Orchestration Reference Architecture v1.0
          </div>
          <div style={{
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: 9,
            color: COLORS.textDim,
          }}>
            March 2026
          </div>
        </div>
      </div>
    </div>
  );
}
