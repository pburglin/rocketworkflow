interface Node {
  id: string
  type: string
  data: {
    label: string
    triggerType?: string
    agentType?: string
    config?: Record<string, any>
    [key: string]: any
  }
}

interface NodeEditorProps {
  node: Node
  onUpdate: (data: any) => void
}

export default function NodeEditor({ node, onUpdate }: NodeEditorProps) {
  const handleChange = (key: string, value: any) => {
    onUpdate({ [key]: value })
  }

  const handleConfigChange = (key: string, value: any) => {
    onUpdate({ 
      config: { 
        ...(node.data.config || {}), 
        [key]: value 
      } 
    })
  }

  const renderFields = () => {
    switch (node.type) {
      case 'agent':
        return (
          <>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Name this agent">
                Label
              </label>
              <input
                type="text"
                value={node.data.label || ''}
                onChange={(e) => handleChange('label', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
                placeholder="Agent name"
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Select AI model">
                Model
              </label>
              <select
                value={node.data.config?.model || 'flash'}
                onChange={(e) => handleConfigChange('model', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              >
                <option value="flash">Flash (fast)</option>
                <option value="deepseek">DeepSeek (deep)</option>
                <option value="minimax">MiniMax</option>
                <option value="ollama">Ollama (local)</option>
              </select>
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Task description">
                Task Description
              </label>
              <textarea
                value={node.data.config?.task || ''}
                onChange={(e) => handleConfigChange('task', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px',
                  minHeight: '80px',
                  resize: 'vertical'
                }}
                placeholder="What should this agent do?"
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Maximum tokens">
                Max Tokens
              </label>
              <input
                type="number"
                value={node.data.config?.maxTokens || 4000}
                onChange={(e) => handleConfigChange('maxTokens', parseInt(e.target.value))}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
            </div>
          </>
        )

      case 'trigger':
        return (
          <>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Trigger name">
                Label
              </label>
              <input
                type="text"
                value={node.data.label || ''}
                onChange={(e) => handleChange('label', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Type of trigger">
                Trigger Type
              </label>
              <select
                value={node.data.triggerType || 'manual'}
                onChange={(e) => handleChange('triggerType', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              >
                <option value="manual">Manual (click to start)</option>
                <option value="cron">Scheduled (cron)</option>
                <option value="whatsapp">WhatsApp message</option>
                <option value="webhook">HTTP webhook</option>
              </select>
            </div>
            {node.data.triggerType === 'cron' && (
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Cron expression">
                  Cron Expression
                </label>
                <input
                  type="text"
                  value={node.data.config?.cron || ''}
                  onChange={(e) => handleConfigChange('cron', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    background: '#2d2d44',
                    border: '1px solid #4a4a6a',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '13px'
                  }}
                  placeholder="0 6 * * *"
                />
              </div>
            )}
            {node.data.triggerType === 'whatsapp' && (
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="WhatsApp trigger">
                  Message Pattern
                </label>
                <input
                  type="text"
                  value={node.data.config?.pattern || ''}
                  onChange={(e) => handleConfigChange('pattern', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    background: '#2d2d44',
                    border: '1px solid #4a4a6a',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '13px'
                  }}
                  placeholder="e.g., /run workflow"
                />
              </div>
            )}
            {node.data.triggerType === 'webhook' && (
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Webhook URL">
                  Webhook Path
                </label>
                <input
                  type="text"
                  value={node.data.config?.path || ''}
                  onChange={(e) => handleConfigChange('path', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    background: '#2d2d44',
                    border: '1px solid #4a4a6a',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '13px'
                  }}
                  placeholder="/webhook/my-workflow"
                />
              </div>
            )}
          </>
        )

      case 'tool':
        return (
          <>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Tool name">
                Label
              </label>
              <input
                type="text"
                value={node.data.label || ''}
                onChange={(e) => handleChange('label', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Select tool">
                Tool
              </label>
              <select
                value={node.data.config?.tool || 'exec'}
                onChange={(e) => handleConfigChange('tool', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              >
                <option value="exec">Shell Command</option>
                <option value="web_search">Web Search</option>
                <option value="web_fetch">Web Fetch</option>
                <option value="message">Send Message</option>
                <option value="tts">Text to Speech</option>
              </select>
            </div>
            {node.data.config?.tool === 'exec' && (
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Shell command">
                  Command
                </label>
                <textarea
                  value={node.data.config?.command || ''}
                  onChange={(e) => handleConfigChange('command', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    background: '#2d2d44',
                    border: '1px solid #4a4a6a',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '13px',
                    minHeight: '80px',
                    resize: 'vertical',
                    fontFamily: 'monospace'
                  }}
                  placeholder="ls -la"
                />
              </div>
            )}
            {node.data.config?.tool === 'web_search' && (
              <div style={{ marginBottom: '12px' }}>
                <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Search query">
                  Search Query
                </label>
                <input
                  type="text"
                  value={node.data.config?.query || ''}
                  onChange={(e) => handleConfigChange('query', e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px',
                    background: '#2d2d44',
                    border: '1px solid #4a4a6a',
                    borderRadius: '4px',
                    color: '#fff',
                    fontSize: '13px'
                  }}
                  placeholder="What to search for"
                />
              </div>
            )}
            {node.data.config?.tool === 'message' && (
              <>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Recipient">
                    Recipient
                  </label>
                  <input
                    type="text"
                    value={node.data.config?.to || ''}
                    onChange={(e) => handleConfigChange('to', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px',
                      background: '#2d2d44',
                      border: '1px solid #4a4a6a',
                      borderRadius: '4px',
                      color: '#fff',
                      fontSize: '13px'
                    }}
                    placeholder="+17033096264"
                  />
                </div>
                <div style={{ marginBottom: '12px' }}>
                  <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Message">
                    Message
                  </label>
                  <textarea
                    value={node.data.config?.message || ''}
                    onChange={(e) => handleConfigChange('message', e.target.value)}
                    style={{
                      width: '100%',
                      padding: '8px',
                      background: '#2d2d44',
                      border: '1px solid #4a4a6a',
                      borderRadius: '4px',
                      color: '#fff',
                      fontSize: '13px',
                      minHeight: '60px',
                      resize: 'vertical'
                    }}
                    placeholder="Message text"
                  />
                </div>
              </>
            )}
          </>
        )

      case 'router':
        return (
          <>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Router name">
                Label
              </label>
              <input
                type="text"
                value={node.data.label || ''}
                onChange={(e) => handleChange('label', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px'
                }}
              />
            </div>
            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', color: '#aaa', fontSize: '11px', marginBottom: '4px' }} title="Condition expression">
                Condition (JavaScript)
              </label>
              <textarea
                value={node.data.config?.condition || ''}
                onChange={(e) => handleConfigChange('condition', e.target.value)}
                style={{
                  width: '100%',
                  padding: '8px',
                  background: '#2d2d44',
                  border: '1px solid #4a4a6a',
                  borderRadius: '4px',
                  color: '#fff',
                  fontSize: '13px',
                  minHeight: '80px',
                  resize: 'vertical',
                  fontFamily: 'monospace'
                }}
                placeholder="e.g., output.success ? 'a' : 'b'"
              />
              <p style={{ color: '#666', fontSize: '10px', marginTop: '4px' }}>
                Return 'a' for top output, 'b' for bottom output
              </p>
            </div>
          </>
        )

      default:
        return <p style={{ color: '#888', fontSize: '12px' }}>No configuration available</p>
    }
  }

  return (
    <div>
      {renderFields()}
    </div>
  )
}