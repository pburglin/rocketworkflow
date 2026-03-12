interface SidebarProps {
  onExecute: () => void
  onExportJSON: () => void
  onExportOpenClaw: () => void
  isExecuting: boolean
}

export default function Sidebar({ onExecute, onExportJSON, onExportOpenClaw, isExecuting }: SidebarProps) {
  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    event.dataTransfer.setData('application/reactflow', nodeType)
    event.dataTransfer.effectAllowed = 'move'
  }

  return (
    <aside style={{
      width: '200px',
      background: '#16213e',
      padding: '15px',
      borderRight: '1px solid #0f3460',
      display: 'flex',
      flexDirection: 'column'
    }}>
      <h3 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#e94560' }}>
        📦 Node Palette
      </h3>
      
      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'agent')}
        style={{
          padding: '10px',
          marginBottom: '10px',
          background: '#4a154b',
          border: '1px solid #e040fb',
          borderRadius: '6px',
          cursor: 'grab',
          fontSize: '12px',
          color: '#fff'
        }}
        title="Drag to canvas to create an AI agent node. Agents process tasks using AI models."
      >
        <span style={{ marginRight: '6px' }}>🤖</span>
        Agent Node
        <div style={{ fontSize: '10px', opacity: 0.7, marginTop: '4px' }}>
          AI-powered task processor
        </div>
      </div>
      
      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'trigger')}
        style={{
          padding: '10px',
          marginBottom: '10px',
          background: '#0d47a1',
          border: '1px solid #42a5f5',
          borderRadius: '6px',
          cursor: 'grab',
          fontSize: '12px',
          color: '#fff'
        }}
        title="Drag to canvas to create a trigger. Triggers start workflow execution."
      >
        <span style={{ marginRight: '6px' }}>⚡</span>
        Trigger Node
        <div style={{ fontSize: '10px', opacity: 0.7, marginTop: '4px' }}>
          Starts workflow execution
        </div>
      </div>
      
      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'tool')}
        style={{
          padding: '10px',
          marginBottom: '10px',
          background: '#1b5e20',
          border: '1px solid #69f0ae',
          borderRadius: '6px',
          cursor: 'grab',
          fontSize: '12px',
          color: '#fff'
        }}
        title="Drag to canvas to create a tool node. Tools perform specific actions like running commands."
      >
        <span style={{ marginRight: '6px' }}>🔧</span>
        Tool Node
        <div style={{ fontSize: '10px', opacity: 0.7, marginTop: '4px' }}>
          Executes actions/tasks
        </div>
      </div>

      <div
        draggable
        onDragStart={(e) => onDragStart(e, 'router')}
        style={{
          padding: '10px',
          marginBottom: '10px',
          background: '#e65100',
          border: '1px solid #ffb74d',
          borderRadius: '6px',
          cursor: 'grab',
          fontSize: '12px',
          color: '#fff'
        }}
        title="Drag to canvas to create a router. Routers direct workflow based on conditions."
      >
        <span style={{ marginRight: '6px' }}>🔀</span>
        Router Node
        <div style={{ fontSize: '10px', opacity: 0.7, marginTop: '4px' }}>
          Conditional branching
        </div>
      </div>

      <hr style={{ borderColor: '#0f3460', margin: '20px 0' }} />
      
      <h3 style={{ margin: '0 0 15px 0', fontSize: '14px', color: '#e94560' }}>
        ⚡ Actions
      </h3>
      
      <button
        onClick={onExecute}
        disabled={isExecuting}
        style={{
          padding: '12px',
          marginBottom: '10px',
          background: isExecuting ? '#333' : '#1565c0',
          border: '1px solid #42a5f5',
          borderRadius: '6px',
          color: '#fff',
          fontSize: '12px',
          cursor: isExecuting ? 'not-allowed' : 'pointer',
          width: '100%'
        }}
        title="Validate workflow by simulating execution. Shows which nodes run and in what order."
      >
        {isExecuting ? '⏳ Running...' : '▶️ Validate & Execute'}
      </button>
      
      <button
        onClick={onExportJSON}
        style={{
          padding: '12px',
          marginBottom: '10px',
          background: '#6a1b9a',
          border: '1px solid #ab47bc',
          borderRadius: '6px',
          color: '#fff',
          fontSize: '12px',
          cursor: 'pointer',
          width: '100%'
        }}
        title="Export workflow as JSON file for backup or sharing."
      >
        📥 Export to JSON
      </button>
      
      <button
        onClick={onExportOpenClaw}
        style={{
          padding: '12px',
          marginBottom: '10px',
          background: '#2e7d32',
          border: '1px solid #69f0ae',
          borderRadius: '6px',
          color: '#fff',
          fontSize: '12px',
          cursor: 'pointer',
          width: '100%'
        }}
        title="Export as OpenClaw shell script that can be run in the system."
      >
        🚀 Export to OpenClaw
      </button>
      
      <div style={{ marginTop: 'auto' }}>
        <hr style={{ borderColor: '#0f3460', margin: '20px 0' }} />
        <p style={{ fontSize: '11px', color: '#888', marginBottom: '8px' }}>
          💡 <strong>Tips:</strong>
        </p>
        <ul style={{ fontSize: '10px', color: '#666', paddingLeft: '16px', margin: 0 }}>
          <li style={{ marginBottom: '4px' }}>Drag nodes to canvas</li>
          <li style={{ marginBottom: '4px' }}>Click nodes to edit</li>
          <li style={{ marginBottom: '4px' }}>Click lines to edit variables</li>
          <li style={{ marginBottom: '4px' }}>Select + Delete to remove</li>
        </ul>

        <div style={{ marginTop: '14px', fontSize: '11px' }}>
          <a
            href="https://github.com/pburglin/rocketworkflow"
            target="_blank"
            rel="noreferrer"
            style={{
              color: '#69f0ae',
              textDecoration: 'none',
              fontWeight: 600
            }}
            title="Open the RocketWorkflow GitHub repository"
          >
            🔗 Project Repository
          </a>
        </div>
      </div>
    </aside>
  )
}