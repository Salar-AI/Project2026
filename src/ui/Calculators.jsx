import NEXTULTRACalculator from './calculators/NEXTULTRACalculator'

export default function Calculators(){
  return (
    <section id="calculators" className="space-y-6">
      <h2 className="text-2xl font-semibold text-gray-900">NEXTULTRA Interactive Calculator</h2>
      <p className="text-gray-600">Complete engineering calculator with solidity, drag coefficient, area analysis, and 2D CAD visualization. Use for preliminary engineering - final designs must be checked against local codes.</p>
      <NEXTULTRACalculator />
    </section>
  )
}
