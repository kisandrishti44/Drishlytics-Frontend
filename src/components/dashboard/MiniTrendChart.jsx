function MiniTrendChart({ points = [], color = '#6aa66f' }) {
  if (!points.length) {
    return <div className="mt-4 h-16 rounded-2xl bg-[#f4f7f1]"></div>
  }

  const values = points.map((point) => Number(point.value))
  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = max - min || 1

  const line = points
    .map((point, index) => {
      const x = (index / Math.max(points.length - 1, 1)) * 100
      const y = 100 - ((Number(point.value) - min) / range) * 100
      return `${x},${y}`
    })
    .join(' ')

  return (
    <svg viewBox="0 0 100 100" className="mt-4 h-16 w-full overflow-visible">
      <polyline fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" points={line} />
    </svg>
  )
}

export default MiniTrendChart
