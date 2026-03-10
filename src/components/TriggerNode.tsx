import { Handle, Position } from '@xyflow/react'

interface NodeData {
  label: string
  [key: string]: any
}

interface NodeProps {
  data: NodeData
}

export default function TriggerNode({ data }: NodeProps) {
  return (
    <div style={{
      padding: '10px 15px',
      borderRadius: '8px',
      background: '#0d47a1',
      border: '2px solid #42a5f5',
      color: '#fff',
      minWidth: '120px',
    }}>
      <Handle type="target" position={Position.Top} />
      <div style={{ fontWeight: 'bold', fontSize: '12px' }}>⚡ Trigger</div>
      <div style={{ fontSize: '11px', opacity: 0.8 }}>{data.label}</div>
      <Handle type="source" position={Position.Bottom} />
    </div>
  )
}
