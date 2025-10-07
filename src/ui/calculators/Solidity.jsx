import { useState } from 'react'
import { soliditySimple, solidityAdvanced, solidityDiamond, soliditySquare, nettingTypes, getNettingWeight, getNettingMesh } from '../../lib/calc'

export default function Solidity(){
  const [nettingType, setNettingType] = useState('baseball')
  const [twine, setTwine] = useState(1.15) // mm
  const [pattern, setPattern] = useState('square') // square or diamond
  
  const mesh = getNettingMesh(nettingType)
  const weightPerM2 = getNettingWeight(nettingType)
  
  const sSimple = soliditySimple(twine, mesh)
  const sAdv = solidityAdvanced(twine, mesh)
  const sDiamond = solidityDiamond(twine, mesh)
  const sSquare = soliditySquare(twine, mesh)

  return (
    <div>
      <h3 className="text-lg font-semibold">NEXTULTRA Solidity Calculator</h3>
      
      <label className="label mt-4">Netting Type</label>
      <select className="input" value={nettingType} onChange={e=>setNettingType(e.target.value)}>
        <option value="baseball">Baseball Spectator (89mm mesh)</option>
        <option value="golf">Golf Netting (50.6mm mesh)</option>
      </select>

      <label className="label mt-3">Twine diameter (mm)</label>
      <input 
        className="input" 
        type="number" 
        value={twine} 
        onChange={e=>setTwine(parseFloat(e.target.value))}
      />

      <label className="label mt-3">Pattern</label>
      <select className="input" value={pattern} onChange={e=>setPattern(e.target.value)}>
        <option value="square">Square</option>
        <option value="diamond">Diamond</option>
      </select>

      <div className="mt-4 text-sm space-y-1">
        <div className="font-medium text-neutral-200">{nettingTypes[nettingType].name}</div>
        <div>Mesh size: <span className="font-mono">{mesh} mm</span></div>
        <div>Weight: <span className="font-mono">{nettingTypes[nettingType].weight_g_per_m2} g/m²</span></div>
        <div className="mt-2 pt-2 border-t border-neutral-700">
          <div>Simple: <span className="font-mono">{(sSimple*100).toFixed(2)}%</span></div>
          <div>Advanced: <span className="font-mono">{(sAdv*100).toFixed(2)}%</span></div>
          <div>Square Pattern: <span className="font-mono">{(sSquare*100).toFixed(2)}%</span></div>
          <div>Diamond Pattern: <span className="font-mono">{(sDiamond*100).toFixed(2)}%</span></div>
        </div>
      </div>
    </div>
  )
}
