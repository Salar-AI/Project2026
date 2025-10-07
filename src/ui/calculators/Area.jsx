import { useState } from 'react'
import { areaSq, estimateWeightCost, nettingTypes, getNettingWeight, getNettingMesh } from '../../lib/calc'
import NettingCAD from './NettingCAD'

export default function Area(){
  const [unit, setUnit] = useState('m')
  const [length, setLength] = useState(30)
  const [height, setHeight] = useState(10)
  const [nettingType, setNettingType] = useState('baseball')
  const [pricePerKg, setPricePerKg] = useState(parseFloat(import.meta.env.VITE_DEFAULT_PRICE_PER_KG || '19.5'))
  const [ropeMaterial, setRopeMaterial] = useState('polyester')
  const [ropeDiameter, setRopeDiameter] = useState('5/16')

  const { m2, ft2 } = areaSq(length, height, unit)
  const weightPerM2 = getNettingWeight(nettingType)
  const { weight_kg, cost } = estimateWeightCost(m2, weightPerM2, pricePerKg)

  return (
    <div>
      <h3 className="text-lg font-semibold">NEXTULTRA Area Calculator</h3>
      
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div>
          <label className="label">Netting Type</label>
          <select className="input" value={nettingType} onChange={e=>setNettingType(e.target.value)}>
            <option value="baseball">Baseball Spectator (89mm mesh)</option>
            <option value="golf">Golf Netting (50.6mm mesh)</option>
          </select>
        </div>
        <div>
          <label className="label">Unit</label>
          <select className="input" value={unit} onChange={e=>setUnit(e.target.value)}>
            <option value="m">Meters</option>
            <option value="ft">Feet</option>
          </select>
        </div>
        <div>
          <label className="label">Length</label>
          <input className="input" type="number" value={length} onChange={e=>setLength(parseFloat(e.target.value))}/>
        </div>
        <div>
          <label className="label">Height</label>
          <input className="input" type="number" value={height} onChange={e=>setHeight(parseFloat(e.target.value))}/>
        </div>
        <div>
          <label className="label">Price per kg (USD)</label>
          <input className="input" type="number" step="0.01" value={pricePerKg} onChange={e=>setPricePerKg(parseFloat(e.target.value))}/>
        </div>
        <div>
          <label className="label">Border Rope Material</label>
          <select className="input" value={ropeMaterial} onChange={e=>setRopeMaterial(e.target.value)}>
            <option value="polyester">Polyester</option>
            <option value="hmpe">HMPE</option>
          </select>
        </div>
        <div>
          <label className="label">Rope Diameter</label>
          <select className="input" value={ropeDiameter} onChange={e=>setRopeDiameter(e.target.value)}>
            <option value="1/4">1/4 inch</option>
            <option value="5/16">5/16 inch</option>
            <option value="3/8">3/8 inch</option>
          </select>
        </div>
      </div>
      <div className="mt-4 text-sm space-y-1">
        <div className="font-medium text-neutral-200">{nettingTypes[nettingType].name}</div>
        <div>Mesh size: <span className="font-mono">{getNettingMesh(nettingType)} mm</span></div>
        <div>Weight per m²: <span className="font-mono">{nettingTypes[nettingType].weight_g_per_m2} g/m²</span></div>
        <div className="mt-2 pt-2 border-t border-neutral-700">
          <div>Area: <span className="font-mono">{m2.toFixed(2)} m²</span> • <span className="font-mono">{ft2.toFixed(1)} ft²</span></div>
          <div>Est. total weight: <span className="font-mono">{weight_kg.toFixed(2)} kg</span></div>
          <div>Est. material cost: <span className="font-mono">${cost.toFixed(2)}</span></div>
        </div>
      </div>
      
      <NettingCAD length={length} height={height} unit={unit} ropeMaterial={ropeMaterial} ropeDiameter={ropeDiameter} />
    </div>
  )
}
