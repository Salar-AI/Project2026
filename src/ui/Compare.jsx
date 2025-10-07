export default function Compare(){
  return (
    <section className="card">
      <h2 className="text-2xl font-semibold text-gray-900">Performance vs Price</h2>
      <p className="text-gray-600 mt-2">Next Ultra HMPE is engineered to deliver top-tier UV life, low stretch, and abrasion resistance at a compelling price point compared to Ultra Cross and nylon/polyester alternatives.</p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-gray-600">
            <tr className="border-b border-gray-200">
              <th className="text-left py-2">Metric</th>
              <th className="text-left py-2">Next Ultra HMPE</th>
              <th className="text-left py-2">Ultra Cross (ref)</th>
              <th className="text-left py-2">Nylon</th>
              <th className="text-left py-2">Polyester</th>
            </tr>
          </thead>
          <tbody>
            <tr className="border-b border-gray-200"><td className="py-2">Weight / m²</td><td>Low</td><td>Low</td><td>Med</td><td>High</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">UV Life</td><td>Excellent</td><td>Excellent</td><td>Fair</td><td>Good</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Water Absorption</td><td>Zero</td><td>Zero</td><td>High</td><td>Low</td></tr>
            <tr><td className="py-2">Price-to-Performance</td><td>Best</td><td>Premium</td><td>Low</td><td>Medium</td></tr>
          </tbody>
        </table>
      </div>
    </section>
  )
}
