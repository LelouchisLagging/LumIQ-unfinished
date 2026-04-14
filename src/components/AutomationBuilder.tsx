import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { UserState, AutomationNode, AutomationConnection, SandboxMission, SandboxTemplate } from '../types';
import { 
  Plus, Play, Save, RotateCcw, X, ChevronDown, 
  Mail, MessageSquare, Filter, Clock, Zap, 
  CheckCircle2, AlertCircle, Bot, Sparkles, Layout, Cpu, Database, Globe, Library
} from 'lucide-react';
import { cn } from '../lib/utils';
import { TemplateLibrary } from './TemplateLibrary';

interface AutomationBuilderProps {
  tool: string;
  userState: UserState;
  onCompleteMission: (missionId: string, xp: number) => void;
  onBack: () => void;
}

const NODE_TYPES = [
  { type: 'trigger', label: 'Triggers', icon: Zap, color: 'text-yellow-500', bg: 'bg-yellow-500/10' },
  { type: 'action', label: 'Actions', icon: Play, color: 'text-accent-blue', bg: 'bg-accent-blue/10' },
  { type: 'filter', label: 'Filters', icon: Filter, color: 'text-accent-violet', bg: 'bg-accent-violet/10' },
  { type: 'delay', label: 'Delays', icon: Clock, color: 'text-slate-400', bg: 'bg-slate-400/10' },
];

const APP_NODES: Record<string, any[]> = {
  trigger: [
    { app: 'Gmail', label: 'New Email Received', icon: Mail },
    { app: 'Slack', label: 'New Message in Channel', icon: MessageSquare },
    { app: 'Webhook', label: 'Catch Hook', icon: Globe },
    { app: 'Database', label: 'New Row Added', icon: Database },
  ],
  action: [
    { app: 'Gmail', label: 'Send Email', icon: Mail },
    { app: 'Slack', label: 'Post Message', icon: MessageSquare },
    { app: 'Database', label: 'Create Record', icon: Database },
    { app: 'AI', label: 'Generate Response', icon: Bot },
  ],
  filter: [
    { app: 'Logic', label: 'Filter: Subject Contains', icon: Filter },
    { app: 'Logic', label: 'Filter: Sender is Admin', icon: Filter },
  ],
  delay: [
    { app: 'Time', label: 'Delay for 5 Minutes', icon: Clock },
    { app: 'Time', label: 'Delay until Tomorrow', icon: Clock },
  ]
};

const MISSIONS: Record<string, SandboxMission[]> = {
  zapier: [
    { id: 'z-1', title: 'Email Trigger', objective: 'Connect a Gmail trigger to a Slack action.', rewardXp: 150, completed: false, tool: 'zapier' },
    { id: 'z-2', title: 'Filter the Noise', objective: 'Add a Filter node between Gmail and Slack.', rewardXp: 200, completed: false, tool: 'zapier' },
  ],
  make: [
    { id: 'm-1', title: 'Data Sync', objective: 'Connect a Database trigger to a Webhook action.', rewardXp: 150, completed: false, tool: 'make' },
  ]
};

export const AutomationBuilder: React.FC<AutomationBuilderProps> = ({ tool, userState, onCompleteMission, onBack }) => {
  const [nodes, setNodes] = useState<AutomationNode[]>([]);
  const [connections, setConnections] = useState<AutomationConnection[]>([]);
  const [activeTab, setActiveTab] = useState<'builder' | 'templates'>('builder');
  const [showNodePicker, setShowNodePicker] = useState(false);
  const [selectedNodeType, setSelectedNodeType] = useState<string | null>(null);
  const [configNode, setConfigNode] = useState<AutomationNode | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [runningNodeId, setRunningNodeId] = useState<string | null>(null);
  const [errorNodeId, setErrorNodeId] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);

  const canvasRef = useRef<HTMLDivElement>(null);

  const addNode = (app: string, label: string, type: any) => {
    const newNode: AutomationNode = {
      id: `node-${Date.now()}`,
      type,
      app,
      label,
      config: {},
      position: { x: 100 + nodes.length * 50, y: 100 + nodes.length * 50 }
    };
    setNodes([...nodes, newNode]);
    setShowNodePicker(false);
  };

  const startConnection = (nodeId: string) => {
    setConnectingFrom(nodeId);
  };

  const endConnection = (toNodeId: string) => {
    if (connectingFrom && connectingFrom !== toNodeId) {
      const exists = connections.find(c => c.fromNodeId === connectingFrom && c.toNodeId === toNodeId);
      if (!exists) {
        setConnections([...connections, { id: `conn-${Date.now()}`, fromNodeId: connectingFrom, toNodeId }]);
      }
    }
    setConnectingFrom(null);
  };

  const runSimulation = async () => {
    setIsRunning(true);
    setErrorNodeId(null);
    setErrorMessage(null);
    setSuccess(false);

    const trigger = nodes.find(n => n.type === 'trigger');
    if (!trigger) {
      setErrorMessage("Missing a Trigger node to start the flow.");
      setIsRunning(false);
      return;
    }

    let currentNode: AutomationNode | undefined = trigger;
    const visited = new Set<string>();

    while (currentNode) {
      setRunningNodeId(currentNode.id);
      await new Promise(r => setTimeout(r, 1000));
      
      visited.add(currentNode.id);
      const connection = connections.find(c => c.fromNodeId === currentNode?.id);
      
      if (!connection) {
        if (currentNode.type !== 'action') {
          setErrorNodeId(currentNode.id);
          setErrorMessage("Flow is incomplete. This node needs an output connection.");
          setIsRunning(false);
          return;
        }
        break;
      }

      currentNode = nodes.find(n => n.id === connection.toNodeId);
      if (visited.has(currentNode?.id || '')) {
        setErrorMessage("Circular dependency detected!");
        setIsRunning(false);
        return;
      }
    }

    setRunningNodeId(null);
    setSuccess(true);
    setIsRunning(false);

    // Check missions
    const currentMissions = MISSIONS[tool] || [];
    const incomplete = currentMissions.filter(m => !userState.sandboxMissionsCompleted.includes(m.id));
    
    for (const m of incomplete) {
      if (m.id === 'z-1' && nodes.some(n => n.app === 'Gmail') && nodes.some(n => n.app === 'Slack')) {
        onCompleteMission(m.id, m.rewardXp);
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-bg flex flex-col font-sans overflow-hidden">
      {/* Header */}
      <header className="h-16 border-b border-white/5 bg-bg/80 backdrop-blur-xl flex items-center justify-between px-6 z-30">
        <div className="flex items-center gap-4">
          <button onClick={onBack} className="p-2 hover:bg-white/5 rounded-full transition-colors">
            <X size={20} />
          </button>
          <div className="h-8 w-px bg-white/10" />
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold uppercase tracking-widest text-slate-500">{tool} Sandbox</span>
            <div className="flex items-center gap-1 px-2 py-0.5 bg-accent-blue/10 border border-accent-blue/20 rounded text-[10px] font-bold text-accent-blue">
              <Zap size={10} className="fill-accent-blue" />
              <span>LIVE SIMULATOR</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex bg-white/5 p-1 rounded-xl mr-4">
            <button 
              onClick={() => setActiveTab('builder')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2",
                activeTab === 'builder' ? "bg-accent-blue text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <Layout size={14} />
              Builder
            </button>
            <button 
              onClick={() => setActiveTab('templates')}
              className={cn(
                "px-4 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-2",
                activeTab === 'templates' ? "bg-accent-blue text-white shadow-lg" : "text-slate-500 hover:text-slate-300"
              )}
            >
              <Library size={14} />
              Templates
            </button>
          </div>
          <button 
            onClick={() => { setNodes([]); setConnections([]); }}
            className="p-2 text-slate-500 hover:text-white transition-colors"
          >
            <RotateCcw size={20} />
          </button>
          <button 
            onClick={runSimulation}
            disabled={isRunning || nodes.length === 0}
            className={cn(
              "flex items-center gap-2 px-6 py-2 rounded-xl font-bold transition-all",
              isRunning ? "bg-slate-800 text-slate-500" : "bg-accent-blue text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]"
            )}
          >
            <Play size={16} className="fill-current" />
            {isRunning ? "Running..." : "Run Simulation"}
          </button>
        </div>
      </header>

      {/* Main Canvas Area */}
      <div className="flex-1 relative overflow-hidden">
        <AnimatePresence mode="wait">
          {activeTab === 'builder' ? (
            <motion.div 
              key="builder"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              {/* Dot Grid Background */}
              <div 
                className="absolute inset-0 opacity-[0.03]" 
                style={{ 
                  backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', 
                  backgroundSize: '30px 30px' 
                }} 
              />

              {/* Missions Overlay */}
              <div className="absolute top-6 left-6 z-20 space-y-3 pointer-events-none">
                {(MISSIONS[tool] || []).map(mission => (
                  <motion.div 
                    key={mission.id}
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    className={cn(
                      "p-4 glass-card border-white/5 w-64 pointer-events-auto",
                      userState.sandboxMissionsCompleted.includes(mission.id) ? "bg-green-500/10 border-green-500/20" : "bg-white/[0.02]"
                    )}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Mission</span>
                      {userState.sandboxMissionsCompleted.includes(mission.id) && <CheckCircle2 size={12} className="text-green-500" />}
                    </div>
                    <h4 className="text-sm font-bold text-white">{mission.title}</h4>
                    <p className="text-[10px] text-slate-400 mt-1">{mission.objective}</p>
                    <div className="mt-2 text-[10px] font-bold text-accent-blue">+{mission.rewardXp} XP</div>
                  </motion.div>
                ))}
              </div>

              {/* Canvas Content */}
              <div ref={canvasRef} className="absolute inset-0 p-20 overflow-auto">
                {/* Connections Layer */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
                  {connections.map(conn => {
                    const fromNode = nodes.find(n => n.id === conn.fromNodeId);
                    const toNode = nodes.find(n => n.id === conn.toNodeId);
                    if (!fromNode || !toNode) return null;

                    const x1 = fromNode.position.x + 200;
                    const y1 = fromNode.position.y + 40;
                    const x2 = toNode.position.x;
                    const y2 = toNode.position.y + 40;

                    return (
                      <g key={conn.id}>
                        <path 
                          d={`M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`}
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="2"
                          fill="none"
                        />
                        <motion.path 
                          d={`M ${x1} ${y1} C ${x1 + 50} ${y1}, ${x2 - 50} ${y2}, ${x2} ${y2}`}
                          stroke={runningNodeId === fromNode.id ? "#22d3ee" : "rgba(255,255,255,0.2)"}
                          strokeWidth="2"
                          fill="none"
                          strokeDasharray="4 4"
                          animate={{ strokeDashoffset: [0, -20] }}
                          transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        />
                      </g>
                    );
                  })}
                </svg>

                {/* Nodes Layer */}
                {nodes.map(node => (
                  <motion.div
                    key={node.id}
                    drag
                    dragMomentum={false}
                    onDrag={(e, info) => {
                      setNodes(nodes.map(n => n.id === node.id ? { ...n, position: { x: n.position.x + info.delta.x, y: n.position.y + info.delta.y } } : n));
                    }}
                    initial={node.position}
                    className={cn(
                      "absolute w-64 glass-card border-white/10 p-4 cursor-grab active:cursor-grabbing z-10",
                      runningNodeId === node.id && "border-accent-blue shadow-[0_0_20px_rgba(34,211,238,0.3)]",
                      errorNodeId === node.id && "border-red-500 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-shake"
                    )}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn("p-2 rounded-lg bg-white/5", runningNodeId === node.id ? "text-accent-blue" : "text-slate-400")}>
                        {(() => {
                          const typeInfo = NODE_TYPES.find(t => t.type === node.type);
                          const Icon = typeInfo?.icon || Zap;
                          return <Icon size={16} />;
                        })()}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{node.app}</div>
                        <div className="text-xs font-bold text-white truncate">{node.label}</div>
                      </div>
                      <button 
                        onClick={() => setNodes(nodes.filter(n => n.id !== node.id))}
                        className="p-1 hover:bg-white/5 rounded text-slate-600 hover:text-red-500"
                      >
                        <X size={14} />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/5">
                      <div 
                        className="w-3 h-3 rounded-full bg-slate-800 border border-white/10 -ml-5.5 cursor-crosshair hover:bg-accent-blue transition-colors"
                        onMouseUp={() => endConnection(node.id)}
                      />
                      <button 
                        onClick={() => setConfigNode(node)}
                        className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white"
                      >
                        Configure
                      </button>
                      <div 
                        className="w-3 h-3 rounded-full bg-slate-800 border border-white/10 -mr-5.5 cursor-crosshair hover:bg-accent-blue transition-colors"
                        onMouseDown={() => startConnection(node.id)}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Add Node Button */}
              <button 
                onClick={() => setShowNodePicker(true)}
                className="absolute bottom-10 right-10 w-16 h-16 rounded-full bg-accent-blue text-white shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-30"
              >
                <Plus size={32} />
              </button>
            </motion.div>
          ) : (
            <motion.div 
              key="templates"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0"
            >
              <TemplateLibrary 
                tool={tool} 
                userState={userState} 
                onSelectTemplate={(template) => {
                  // In a real app, we'd load the nodes/connections
                  // For now, we'll just mock a simple flow
                  setNodes([
                    { id: 'node-1', type: 'trigger', app: 'Gmail', label: 'New Email', config: {}, position: { x: 100, y: 100 } },
                    { id: 'node-2', type: 'action', app: 'Slack', label: 'Post Message', config: {}, position: { x: 400, y: 100 } }
                  ]);
                  setConnections([
                    { id: 'conn-1', fromNodeId: 'node-1', toNodeId: 'node-2' }
                  ]);
                  setActiveTab('builder');
                }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Node Picker Modal */}
      <AnimatePresence>
        {showNodePicker && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-bg/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="w-full max-w-2xl glass-card border-white/10 p-8 space-y-8"
            >
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-white">Add New Node</h2>
                <button onClick={() => setShowNodePicker(false)} className="p-2 hover:bg-white/5 rounded-full">
                  <X size={24} />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-4">
                {NODE_TYPES.map(type => (
                  <button
                    key={type.type}
                    onClick={() => setSelectedNodeType(type.type)}
                    className={cn(
                      "p-6 rounded-3xl border-2 transition-all flex flex-col items-center gap-3",
                      selectedNodeType === type.type 
                        ? "border-accent-blue bg-accent-blue/10" 
                        : "border-white/5 bg-white/[0.02] hover:border-white/10"
                    )}
                  >
                    <div className={cn("p-3 rounded-2xl", type.bg)}>
                      <type.icon size={24} className={type.color} />
                    </div>
                    <span className="text-xs font-bold uppercase tracking-widest text-white">{type.label}</span>
                  </button>
                ))}
              </div>

              {selectedNodeType && (
                <div className="grid grid-cols-2 gap-4 pt-8 border-t border-white/5">
                  {APP_NODES[selectedNodeType].map((appNode, i) => (
                    <button
                      key={i}
                      onClick={() => addNode(appNode.app, appNode.label, selectedNodeType)}
                      className="p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-accent-blue/30 flex items-center gap-4 text-left group transition-all"
                    >
                      <div className="p-2 rounded-lg bg-white/5 text-slate-400 group-hover:text-accent-blue">
                        <appNode.icon size={20} />
                      </div>
                      <div>
                        <div className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{appNode.app}</div>
                        <div className="text-sm font-bold text-white">{appNode.label}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success/Error Overlays */}
      <AnimatePresence>
        {success && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 z-[110] bg-bg/60 backdrop-blur-sm flex items-center justify-center p-6"
          >
            <div className="max-w-md w-full glass-card border-green-500/30 bg-green-500/5 p-10 text-center space-y-6">
              <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
                <CheckCircle2 size={40} className="text-green-500" />
              </div>
              <div className="space-y-2">
                <h2 className="text-3xl font-black text-white italic tracking-tighter">FLOW EXECUTED</h2>
                <p className="text-slate-400">Your automation successfully connected and processed the simulated data.</p>
              </div>
              <div className="p-4 bg-black/40 rounded-xl border border-white/5 text-left font-mono text-[10px] text-slate-500 space-y-1">
                <p>{'>'} Initializing trigger: Gmail_01</p>
                <p>{'>'} Data received: {`{ "subject": "Invoice #123", "from": "billing@acme.com" }`}</p>
                <p>{'>'} Processing action: Slack_01</p>
                <p>{'>'} Status: 200 OK</p>
              </div>
              <button 
                onClick={() => setSuccess(false)}
                className="w-full py-4 bg-green-500 text-white font-bold rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.4)]"
              >
                AWESOME
              </button>
            </div>
          </motion.div>
        )}

        {errorMessage && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[110] bg-red-500 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4"
          >
            <AlertCircle size={24} />
            <div className="text-sm font-bold">{errorMessage}</div>
            <button onClick={() => setErrorMessage(null)} className="p-1 hover:bg-white/10 rounded">
              <X size={16} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
