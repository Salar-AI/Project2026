import { useState } from 'react'
import { solidityDiamond, soliditySquare, dragCoefficient, dragForcePerM2, nettingTypes, getNettingWeight, getNettingMesh } from '../../lib/calc'

export default function Drag(){
  const [nettingType, setNettingType] = useState('baseball')
  const [twine, setTwine] = useState(1.15) // mm
  const [pattern, setPattern] = useState('square')
  const [V, setV] = useState(20) // m/s (≈ 45 mph)
  const [rho, setRho] = useState(1.225) // air density kg/m3

  const mesh = getNettingMesh(nettingType)
  const weightPerM2 = getNettingWeight(nettingType)
  const solidity = pattern === 'diamond' ? solidityDiamond(twine, mesh) : soliditySquare(twine, mesh)
  const Cd = dragCoefficient(solidity, 1.1)
  const F = dragForcePerM2(rho, V, Cd)

  return (
    <div>
      <h3 className="text-lg font-semibold">NEXTULTRA Drag Calculator</h3>
      
      <div className="grid grid-cols-2 gap-3 mt-4">
        <div>
          <label className="label">Netting Type</label>
          <select className="input" value={nettingType} onChange={e=>setNettingType(e.target.value)}>
            <option value="baseball">Baseball Spectator (89mm)</option>
            <option value="golf">Golf Netting (50.6mm)</option>
          </select>
        </div>
        <div>
          <label className="label">Twine (mm)</label>
          <input className="input" type="number" value={twine} onChange={e=>setTwine(parseFloat(e.target.value))}/>
        </div>
        <div>
          <label className="label">Pattern</label>
          <select className="input" value={pattern} onChange={e=>setPattern(e.target.value)}>
            <option value="square">Square</option>
            <option value="diamond">Diamond</option>
          </select>
        </div>
        <div>
          <label className="label">Wind speed (m/s)</label>
          <input className="input" type="number" value={V} onChange={e=>setV(parseFloat(e.target.value))}/>
        </div>
        <div>
          <label className="label">Air density ρ (kg/m³)</label>
          <input className="input" type="number" value={rho} onChange={e=>setRho(parseFloat(e.target.value))}/>
        </div>
      </div>

      <div className="mt-4 text-sm space-y-1">
        <div className="font-medium text-neutral-200">{nettingTypes[nettingType].name}</div>
        <div>Mesh size: <span className="font-mono">{mesh} mm</span></div>
        <div>Weight: <span className="font-mono">{nettingTypes[nettingType].weight_g_per_m2} g/m²</span></div>
        <div className="mt-2 pt-2 border-t border-neutral-700">
          <div>Solidity ({pattern}): <span className="font-mono">{(solidity*100).toFixed(2)}%</span></div>
          <div>Cd: <span className="font-mono">{Cd.toFixed(3)}</span></div>
          <div>Drag force per m²: <span className="font-mono">{F.toFixed(1)} N</span></div>
        </div>
      </div>
    </div>
  )
}
