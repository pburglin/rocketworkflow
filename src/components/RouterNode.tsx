import { Handle, Position } from '@xyflow/react'

interface NodeData {
  label: string
  [key: string]: any
}

interface NodeProps {
  data: NodeData
}

export default function RouterNode({ data }: NodeProps) {
  return (
    <div style={{
      padding: '10px 15px',
      borderRadius: '8px',
      background: '#e65100',
      border: '2px solid #ffb74d',
      color: '#fff',
      minWidth: '120px',
    }}>
      <Handle type="target" position={Position.Top} />
      <div style={{ fontWeight: 'bold', fontSize: '12px' }}>🔀 Router</div>
      <div style={{ fontSize: '11px', opacity: 0.8 }}>{data.label}</div>
      <Handle type="source" position={Position.Bottom} id="a" style={{ left: '30%' }} />
      <Handle type="source" position={Position.Bottom} id="b" style={{ left: '70%' }} />
    </div>
  )
}
