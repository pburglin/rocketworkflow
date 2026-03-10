import { useState } from 'react'

export interface Edge {
  id: string
  source: string
  target: string
  data?: {
    variables?: Array<{
      name: string
      from: string
      to: string
    }>
    [key: string]: any
  }
}

interface EdgeEditorProps {
  edge: Edge
  onUpdate: (data: any) => void
}

export default function EdgeEditor({ edge, onUpdate }: EdgeEditorProps) {
  const [newVarName, setNewVarName] = useState('')
  const [newVarFrom, setNewVarFrom] = useState('')
  const [newVarTo, setNewVarTo] = useState('')

  const variables = edge.data?.variables || []

  const addVariable = () => {
    if (!newVarName.trim()) return
    
    const newVar = {
      name: newVarName,
      from: newVarFrom || 'output',
      to: newVarTo || newVarName,
    }
    
    onUpdate({
      variables: [...variables, newVar]
    })
    
    setNewVarName('')
    setNewVarFrom('')
    setNewVarTo('')
  }

  const removeVariable = (index: number) => {
    const newVars = [...variables]
    newVars.splice(index, 1)
    onUpdate({ variables: newVars })
  }

  return (
    <div>
      <div style={{ marginBottom: '15px', padding: '10px', background: '#2a2a4a', borderRadius: '6px' }}>
        <p style={{ margin: '0 0 8px 0', color: '#aaa', fontSize: '11px' }}>
          <strong>From:</strong> {edge.source} → <strong>To:</strong> {edge.target}
        </p>
      </div>

      <div style={{ marginBottom: '15px' }}>
        <h4 style={{ margin: '0 0 10px 0', color: '#fff', fontSize: '12px' }} title="Variables passed between nodes">
          📤 Variables Passed Down
        </h4>
        
        {variables.length === 0 ? (
          <p style={{ color: '#666', fontSize: '11px', fontStyle: 'italic' }}>
            No variables configured. Data won't be passed.
          </p>
        ) : (
          <div style={{ marginBottom: '10px' }}>
            {variables.map((v, i) => (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '5px',
                padding: '6px',
                background: '#2d2d44',
                borderRadius: '4px',
                marginBottom: '5px',
                fontSize: '11px'
              }}>
                <span style={{ color: '#69f0ae' }}>{v.from}</span>
                <span style={{ color: '#aaa' }}>→</span>
                <span style={{ color: '#e040fb' }}>{v.to}</span>
                <span style={{ color: '#666' }}>({v.name})</span>
                <button
                  onClick={() => removeVariable(i)}
                  style={{
                    marginLeft: 'auto',
                    background: 'none',
                    border: 'none',
                    color: '#ff6b6b',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                  title="Remove variable"
                >
                  ✕
                </button>
              </div>
            ))}
          </div>
        )}

        <div style={{ marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #4a4a6a' }}>
          <p style={{ margin: '0 0 8px 0', color: '#888', fontSize: '10px' }}>Add new variable:</p>
          
          <div style={{ display: 'grid', gap: '5px' }}>
            <input
              type="text"
              value={newVarName}
              onChange={(e) => setNewVarName(e.target.value)}
              placeholder="Variable name"
              title="The variable name to pass"
              style={{
                width: '100%',
                padding: '6px',
                background: '#2d2d44',
                border: '1px solid #4a4a6a',
                borderRadius: '4px',
                color: '#fff',
                fontSize: '12px'
              }}
            />
            <div style={{ display: 'flex', gap: '5px' }}>
              <input
                type="text"
                value={newVarFrom}
                onChange={(e) => setNewVarFrom(e.target.value)}
                placeholder="From (e.g., output)"
                title="Source variable name"
                style={{
                  flex: 1,
                  padding: '6px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
              <input
                type="text"
                value={newVarTo}
                onChange={(e) => setNewVarTo(e.target.value)}
                placeholder="To (same name)"
                title="Target variable name"
                style={{
                  flex: 1,
                  padding: '6px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '12px'
                }}
              />
            </div>
            <button
              onClick={addVariable}
              disabled={!newVarName.trim()}
              style={{
                padding: '6px 12px',
                background: newVarName.trim() ? '#4a154b' : '#333',
                border: '1px solid #e040fb',
                borderRadius: '4px',
                color: '#fff',
                fontSize: '12px',
                cursor: newVarName.trim() ? 'pointer' : 'not-allowed'
              }}
              title="Add this variable to the connection"
            >
              + Add Variable
            </button>
          </div>
        </div>
      </div>

      <div style={{ marginTop: '15px', padding: '10px', background: '#1a3a1a', borderRadius: '6px' }}>
        <p style={{ margin: 0, color: '#69f0ae', fontSize: '10px' }}>
          💡 Variables let data flow between agents. Use output variable names from the source node.
        </p>
      </div>
    </div>
  )
}