export default function Specs(){
  return (
    <section className="card" id="specs">
      <h2 className="text-2xl font-semibold text-gray-900">NEXTULTRA Technical Specs</h2>
      <p className="text-gray-600 mt-2">100/50 Netting • 1.15mm diameter • 4 Bar Raschel construction • Weight: 1.3kg per 1000 mesh × 1m</p>
      <div className="overflow-x-auto mt-6">
        <table className="w-full text-sm">
              <thead className="text-gray-900 font-semibold">
                <tr className="border-b border-gray-300">
                  <th className="py-2 text-left">Property</th>
                  <th className="py-2 text-left">Unit</th>
                  <th className="py-2 text-left">NEXTULTRA 100/50</th>
                  <th className="py-2 text-left">Nylon Knotless</th>
                  <th className="py-2 text-left">Knotless Polyester</th>
                </tr>
              </thead>
          <tbody className="text-gray-900">
            <tr className="border-b border-gray-200"><td className="py-2">Specific Gravity</td><td>g/cm³</td><td>0.97</td><td>1.14</td><td>1.38</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Tenacity</td><td>g/denier</td><td>34–35</td><td>~9</td><td>~9</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">UV Resistance</td><td>kly</td><td>≈400</td><td>≈250</td><td>≈300</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Melting Point</td><td>°C</td><td>~145</td><td>~220</td><td>~260</td></tr>
            <tr><td className="py-2">Water Absorption</td><td>%</td><td>~0</td><td>3–4</td><td>0.4</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="mt-4 text-gray-600 list-disc ml-5">
        <li>Surface finish: anti-abrasion bonding for long service life.</li>
        <li>Recommended uses: Golf range barriers, baseball spectator protection, architectural net walls.</li>
        <li>Compliance: Design for local wind codes; calculators provided for preliminary sizing.</li>
      </ul>
    </section>
  )
}
