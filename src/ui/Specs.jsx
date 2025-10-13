export default function Specs(){
  return (
    <section className="card" id="specs">
      <h2 className="text-2xl font-semibold text-gray-900">NextULTRA Technical Specs</h2>
      <div className="overflow-x-auto mt-6">
        <table className="w-full text-sm">
              <thead className="text-gray-900 font-semibold">
                <tr className="border-b border-gray-300">
                  <th className="py-2 text-left">Property</th>
                  <th className="py-2 text-left">Unit</th>
                  <th className="py-2 text-left">NEXTULTRA 100/50</th>
                </tr>
              </thead>
          <tbody className="text-gray-900">
            <tr className="border-b border-gray-200"><td className="py-2">Specific Gravity</td><td>g/cm³</td><td>0.97</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Tenacity</td><td>g/denier</td><td>34–35</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">UV Resistance</td><td>kly</td><td>≈400</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Melting Point</td><td>°C</td><td>~145</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Water Absorption</td><td>%</td><td>0</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Breaking Force</td><td>lbs</td><td>150</td></tr>
            <tr className="border-b border-gray-200"><td className="py-2">Color</td><td>—</td><td>White/Black</td></tr>
          </tbody>
        </table>
      </div>
      <ul className="mt-4 text-gray-600 list-disc ml-5">
        <li>Surface finish: anti-abrasion bonding for long service life.</li>
        <li>Fiber composition: Made from white and extruded black HMPE (not dyed).</li>
        <li>Recommended uses: Golf range barriers, baseball spectator protection, architectural net walls.</li>
        <li>Compliance: Design for local wind codes; calculators provided for preliminary sizing.</li>
      </ul>
    </section>
  )
}
