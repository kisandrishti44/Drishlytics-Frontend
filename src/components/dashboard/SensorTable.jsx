import Badge from '../ui/Badge'
import Card from '../ui/Card'
import MiniTrendChart from './MiniTrendChart'

function SensorTable({ sensors = [] }) {
  return (
    <Card className="overflow-hidden p-0">
      <div className="overflow-x-auto soft-scrollbar">
        <table className="min-w-full divide-y divide-[var(--border-soft)] text-sm">
          <thead className="bg-[#f6f8f4] text-left text-[var(--text-muted)]">
            <tr>
              <th className="px-5 py-4 font-medium">Sensor</th>
              <th className="px-5 py-4 font-medium">Status</th>
              <th className="px-5 py-4 font-medium">Latest</th>
              <th className="px-5 py-4 font-medium">Trend</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-soft)] bg-white">
            {sensors.map((sensor) => (
              <tr key={sensor.deviceId}>
                <td className="px-5 py-4">
                  <div>
                    <p className="font-medium text-[var(--text-primary)]">{sensor.label}</p>
                    <p className="text-xs text-[var(--text-muted)]">{sensor.sensorKey}</p>
                  </div>
                </td>
                <td className="px-5 py-4"><Badge tone={sensor.status === 'ACTIVE' ? 'success' : 'warning'}>{sensor.status}</Badge></td>
                <td className="px-5 py-4 font-semibold text-[var(--text-primary)]">{sensor.latestValue} {sensor.unit || ''}</td>
                <td className="min-w-[180px] px-5 py-4"><MiniTrendChart points={sensor.history || []} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

export default SensorTable
