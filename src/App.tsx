import { useCallback, useState, useRef } from 'react'
import {
  ReactFlow,
  Controls,
  Background,
  useNodesState,
  useEdgesState,
  addEdge,
  Connection,
  Edge,
  Node,
  NodeChange,
  EdgeChange,
  applyNodeChanges,
  applyEdgeChanges,
} from '@xyflow/react'
import '@xyflow/react/dist/style.css'
import AgentNode from './components/AgentNode'
import TriggerNode from './components/TriggerNode'
import ToolNode from './components/ToolNode'
import RouterNode from './components/RouterNode'
import Sidebar from './components/Sidebar'
import NodeEditor from './components/NodeEditor'
import EdgeEditor from './components/EdgeEditor'

const nodeTypes = {
  agent: AgentNode,
  trigger: TriggerNode,
  tool: ToolNode,
  router: RouterNode,
}

const initialNodes: Node[] = [
  {
    id: '1',
    type: 'trigger',
    position: { x: 250, y: 5 },
    data: { label: 'Start Trigger', triggerType: 'manual', config: {} },
  },
  {
    id: '2',
    type: 'agent',
    position: { x: 100, y: 150 },
    data: { label: 'Research Agent', agentType: 'flash', config: { model: 'flash', task: 'Research' } },
  },
  {
    id: '3',
    type: 'agent',
    position: { x: 400, y: 150 },
    data: { label: 'Coding Agent', agentType: 'deepseek', config: { model: 'deepseek', task: 'Code' } },
  },
]

const initialEdges: Edge[] = [
  { id: 'e1-2', source: '1', target: '2', animated: true, data: { variables: [] } },
  { id: 'e1-3', source: '1', target: '3', animated: true, data: { variables: [] } },
]

export default function App() {
  const [nodes, setNodes] = useState<Node[]>(initialNodes)
  const [edges, setEdges] = useState<Edge[]>(initialEdges)
  const [selectedNode, setSelectedNode] = useState<Node | null>(null)
  const [selectedEdge, setSelectedEdge] = useState<Edge | null>(null)
  const [showExecutionPanel, setShowExecutionPanel] = useState(false)
  const [executionLog, setExecutionLog] = useState<string[]>([])
  const [isExecuting, setIsExecuting] = useState(false)
  const reactFlowWrapper = useRef<HTMLDivElement>(null)

  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes((nds) => applyNodeChanges(changes, nds))
    },
    [],
  )

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges((eds) => applyEdgeChanges(changes, eds))
    },
    [],
  )

  const onConnect = useCallback(
    (params: Connection) => {
      const newEdge = { ...params, id: `e${params.source}-${params.target}`, animated: true, data: { variables: [] } } as Edge
      setEdges((eds) => addEdge(newEdge, eds))
    },
    [],
  )

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    setSelectedNode(node)
    setSelectedEdge(null)
  }, [])

  const onEdgeClick = useCallback((_: React.MouseEvent, edge: Edge) => {
    setSelectedEdge(edge)
    setSelectedNode(null)
  }, [])

  const onPaneClick = useCallback(() => {
    setSelectedNode(null)
    setSelectedEdge(null)
  }, [])

  const onDragOver = useCallback((event: React.DragEvent) => {
    event.preventDefault()
    event.dataTransfer.dropEffect = 'move'
  }, [])

  const onDrop = useCallback(
    (event: React.DragEvent) => {
      event.preventDefault()
      const type = event.dataTransfer.getData('application/reactflow')
      if (!type) return

      const position = {
        x: event.clientX - 300,
        y: event.clientY - 50,
      }
      const newNode: Node = {
        id: `${type}-${Date.now()}`,
        type,
        position,
        data: { label: `${type} node`, config: {} },
      }
      setNodes((nds) => nds.concat(newNode))
    },
    [],
  )

  const updateNode = useCallback((nodeId: string, newData: any) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === nodeId) {
          const updated = { ...node, data: { ...node.data, ...newData } }
          // Update selected node reference for live preview
          if (selectedNode?.id === nodeId) {
            setSelectedNode(updated)
          }
          return updated
        }
        return node
      })
    )
  }, [selectedNode])

  const updateEdge = useCallback((edgeId: string, newData: any) => {
    setEdges((eds) => {
      const updated = eds.map((edge) => {
        if (edge.id === edgeId) {
          const updatedEdge = { ...edge, data: { ...edge.data, ...newData } }
          // Update selected edge reference for live preview
          if (selectedEdge?.id === edgeId) {
            setSelectedEdge(updatedEdge)
          }
          return updatedEdge
        }
        return edge
      })
      return updated
    })
  }, [selectedEdge])

  const deleteSelected = useCallback(() => {
    if (selectedNode) {
      setNodes((nds) => nds.filter((n) => n.id !== selectedNode.id))
      setSelectedNode(null)
    }
    if (selectedEdge) {
      setEdges((eds) => eds.filter((e) => e.id !== selectedEdge.id))
      setSelectedEdge(null)
    }
  }, [selectedNode, selectedEdge])

  const executeWorkflow = useCallback(() => {
    setIsExecuting(true)
    setExecutionLog([])
    setShowExecutionPanel(true)
    
    const log: string[] = []
    log.push(`🚀 Starting workflow execution at ${new Date().toLocaleTimeString()}`)
    log.push(`📊 Nodes: ${nodes.length}, Edges: ${edges.length}`)
    log.push('')
    
    // Build adjacency list
    const adjacency: Record<string, string[]> = {}
    nodes.forEach(n => { adjacency[n.id] = [] })
    edges.forEach(e => {
      if (adjacency[e.source]) {
        adjacency[e.source].push(e.target)
      }
    })
    
    // Find trigger nodes
    const triggers = nodes.filter(n => n.type === 'trigger')
    log.push(`⚡ Found ${triggers.length} trigger(s)`)
    
    // Execute BFS from triggers
    const visited = new Set<string>()
    const executeNode = (nodeId: string, depth: number = 0) => {
      if (visited.has(nodeId)) return
      visited.add(nodeId)
      
      const node = nodes.find(n => n.id === nodeId)
      if (!node) return
      
      const indent = '  '.repeat(depth)
      const icon = node.type === 'trigger' ? '⚡' : node.type === 'agent' ? '🤖' : node.type === 'tool' ? '🔧' : '🔀'
      
      log.push(`${indent}${icon} Executing ${node.type}: "${node.data.label || node.id}"`)
      
      if (node.data.config) {
        log.push(`${indent}   Config: ${JSON.stringify(node.data.config).substring(0, 100)}`)
      }
      
      // Process variables from incoming edges
      const incomingEdges = edges.filter(e => e.target === nodeId)
      if (incomingEdges.length > 0) {
        log.push(`${indent}   📥 Received ${incomingEdges.length} connection(s)`)
        incomingEdges.forEach(e => {
          if (e.data && (e.data as any).variables?.length) {
            (e.data as any).variables.forEach((v: any) => {
              log.push(`${indent}      → ${v.from} → ${v.to}`)
            })
          }
        })
      }
      
      // Continue to next nodes
      const nextNodes = adjacency[nodeId] || []
      if (nextNodes.length > 0) {
        log.push(`${indent}   📤 Passing to ${nextNodes.length} downstream node(s)`)
        nextNodes.forEach(nextId => executeNode(nextId, depth + 1))
      }
    }
    
    triggers.forEach(trigger => {
      log.push('')
      executeNode(trigger.id)
    })
    
    log.push('')
    log.push(`✅ Workflow execution complete! Visited ${visited.size} node(s)`)
    log.push(`📝 Note: This is a validation run. Actual execution requires OpenClaw integration.`)
    
    setExecutionLog(log)
    setIsExecuting(false)
  }, [nodes, edges])

  const exportToJSON = useCallback(() => {
    const workflow = {
      name: 'RocketWorkflow Export',
      version: '1.0',
      exportedAt: new Date().toISOString(),
      nodes: nodes.map(n => ({
        id: n.id,
        type: n.type,
        position: n.position,
        data: n.data,
      })),
      edges: edges.map(e => ({
        id: e.id,
        source: e.source,
        target: e.target,
        data: e.data,
      })),
    }
    
    const blob = new Blob([JSON.stringify(workflow, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rocketworkflow-${Date.now()}.json`
    a.click()
    URL.revokeObjectURL(url)
  }, [nodes, edges])

  const exportToOpenClaw = useCallback(() => {
    // Generate OpenClaw script
    let script = `#!/bin/bash
# RocketWorkflow Export - Generated ${new Date().toLocaleString()}
# This script can be run in OpenClaw

`
    
    nodes.forEach(node => {
      if (node.type === 'trigger') {
        script += `# Trigger: ${node.data.label}
# Type: ${node.data.triggerType}
`
      } else if (node.type === 'agent') {
        const config = node.data.config as any || {}
        script += `# Agent: ${node.data.label}
# Model: ${config.model || 'flash'}
# Task: ${config.task || ''}
`
      } else if (node.type === 'tool') {
        const config = node.data.config as any || {}
        script += `# Tool: ${node.data.label}
# Command: ${config.command || ''}
`
      } else if (node.type === 'router') {
        const config = node.data.config as any || {}
        script += `# Router: ${node.data.label}
# Condition: ${config.condition || ''}
`
      }
    })
    
    script += `
# Edge connections:
`
    edges.forEach(edge => {
      script += `# ${edge.source} → ${edge.target}\n`
      const edgeData = edge.data as any
      if (edgeData?.variables?.length) {
        edgeData.variables.forEach((v: any) => {
          script += `#   Variable: ${v.from} → ${v.to}\n`
        })
      }
    })
    
    const blob = new Blob([script], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `rocketworkflow-${Date.now()}.sh`
    a.click()
    URL.revokeObjectURL(url)
  }, [nodes, edges])

  return (
    <div style={{ display: 'flex', height: '100vh', position: 'relative' }}>
      {/* Brand Header */}
      <div style={{
        position: 'absolute',
        top: '20px',
        left: '220px',
        zIndex: 5,
        display: 'flex',
        alignItems: 'center',
        background: 'rgba(22, 33, 62, 0.8)',
        padding: '10px 20px',
        borderRadius: '12px',
        backdropFilter: 'blur(8px)',
        border: '1px solid rgba(233, 69, 96, 0.3)',
        boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
        pointerEvents: 'none'
      }}>
        <div style={{
          fontSize: '28px',
          marginRight: '15px',
          filter: 'drop-shadow(0 0 8px rgba(233, 69, 96, 0.6))'
        }}>
          🚀
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <h1 style={{
            margin: 0,
            fontSize: '20px',
            fontWeight: 'bold',
            color: '#fff',
            letterSpacing: '1px',
            textTransform: 'uppercase'
          }}>
            Rocket<span style={{ color: '#e94560' }}>Workflow</span>
          </h1>
          <span style={{
            fontSize: '10px',
            color: '#888',
            textTransform: 'uppercase',
            letterSpacing: '2px',
            marginTop: '2px'
          }}>
            OpenClaw Multi-Agent Builder
          </span>
        </div>
      </div>

      <Sidebar 
        onExecute={executeWorkflow}
        onExportJSON={exportToJSON}
        onExportOpenClaw={exportToOpenClaw}
        isExecuting={isExecuting}
      />
      <div style={{ flex: 1, height: '100%', position: 'relative' }} ref={reactFlowWrapper}>
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          nodeTypes={nodeTypes}
          onDragOver={onDragOver}
          onDrop={onDrop}
          onNodeClick={onNodeClick}
          onEdgeClick={onEdgeClick}
          onPaneClick={onPaneClick}
          fitView
          selectNodesOnDrag={false}
          panOnScroll
        >
          <Controls 
            style={{ 
              background: '#2d2d44', 
              border: '1px solid #4a4a6a',
              borderRadius: '8px'
            }} 
          />
          <Background color="#444" gap={16} />
        </ReactFlow>

        {/* Execution Panel */}
        {showExecutionPanel && (
          <div style={{
            position: 'absolute',
            bottom: '10px',
            left: '10px',
            right: '10px',
            background: '#1e1e3a',
            border: '1px solid #4a4a6a',
            borderRadius: '8px',
            padding: '15px',
            height: '250px',
            zIndex: 100,
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
            display: 'flex',
            flexDirection: 'column'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h3 style={{ margin: 0, color: '#fff', fontSize: '14px' }}>
                📜 Execution Log
              </h3>
              <button 
                onClick={() => setShowExecutionPanel(false)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#888',
                  cursor: 'pointer',
                  fontSize: '18px'
                }}
              >
                ✕
              </button>
            </div>
            <div style={{
              flex: 1,
              overflow: 'auto',
              background: '#0d0d1a',
              borderRadius: '4px',
              padding: '10px',
              fontFamily: 'monospace',
              fontSize: '12px',
              color: '#69f0ae'
            }}>
              {executionLog.map((line, i) => (
                <div key={i} style={{ marginBottom: '2px' }}>{line}</div>
              ))}
            </div>
          </div>
        )}

        {/* Selection Panel */}
        {(selectedNode || selectedEdge) && (
          <div style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: '#1e1e3a',
            border: '1px solid #4a4a6a',
            borderRadius: '8px',
            padding: '15px',
            width: '300px',
            maxHeight: '80vh',
            overflowY: 'auto',
            zIndex: 100,
            boxShadow: '0 4px 20px rgba(0,0,0,0.5)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <h3 style={{ margin: 0, color: '#fff', fontSize: '14px' }}>
                {selectedNode ? `Edit: ${selectedNode.data.label}` : `Edge Variables`}
              </h3>
              <button 
                onClick={deleteSelected}
                style={{
                  background: '#d32f2f',
                  color: '#fff',
                  border: 'none',
                  borderRadius: '4px',
                  padding: '5px 10px',
                  cursor: 'pointer',
                  fontSize: '12px'
                }}
                title="Delete selected"
              >
                🗑️ Delete
              </button>
            </div>
            
            {selectedNode && (
              <NodeEditor 
                node={selectedNode as any} 
                onUpdate={(data) => updateNode(selectedNode.id, data)} 
              />
            )}
            
            {selectedEdge && (
              <EdgeEditor 
                edge={selectedEdge as any} 
                onUpdate={(data) => updateEdge(selectedEdge.id, data)} 
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}