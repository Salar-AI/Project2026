import { useState, useEffect } from 'react'
import { 
  solidityDiamond, 
  soliditySquare, 
  dragCoefficient, 
  dragForcePerM2, 
  areaSq, 
  estimateWeightCost, 
  nettingTypes, 
  getNettingWeight, 
  getNettingMesh 
} from '../../lib/calc'
import NettingCAD from './NettingCAD'
import * as XLSX from 'xlsx'

export default function NEXTULTRACalculator(){
  const [nettingType, setNettingType] = useState('baseball')
  const [twine, setTwine] = useState(1.15) // mm
  const [pattern, setPattern] = useState('square')
  const [unit, setUnit] = useState('ft')
  const [length, setLength] = useState(100)
  const [height, setHeight] = useState(60)
  const [baleWeight, setBaleWeight] = useState('')
  const [V, setV] = useState(20) // m/s (≈ 45 mph)
  const [rho, setRho] = useState(1.225) // air density kg/m3
  const [pricePerKg, setPricePerKg] = useState(parseFloat(import.meta.env.VITE_DEFAULT_PRICE_PER_KG || '50'))
  const [ropeMaterial, setRopeMaterial] = useState('polyester')
  const [ropeDiameter, setRopeDiameter] = useState('5/16')

  // Get netting specifications
  const mesh = getNettingMesh(nettingType)
  const weightPerM2 = getNettingWeight(nettingType)
  
  // Calculate solidity based on pattern
  const solidity = pattern === 'diamond' ? solidityDiamond(twine, mesh) : soliditySquare(twine, mesh)
  
  // Calculate drag coefficient and force
  const Cd = dragCoefficient(solidity, 1.1)
  const F = dragForcePerM2(rho, V, Cd)
  
  // Calculate area and cost
  const { m2, ft2 } = areaSq(length, height, unit)
  const { weight_kg, cost } = estimateWeightCost(m2, weightPerM2, pricePerKg)
  
  // Calculate rope border weight
  const calculateRopeWeight = () => {
    // Convert dimensions to meters for calculation
    const lengthM = unit === 'ft' ? length * 0.3048 : length
    const heightM = unit === 'ft' ? height * 0.3048 : height
    
    // Calculate perimeter (2 * length + 2 * height)
    const perimeterM = 2 * (lengthM + heightM)
    
    // Rope weight per meter based on material and diameter
    const ropeWeights = {
      'polyester': {
        '1/4': 0.045, // kg/m
        '5/16': 0.070,
        '3/8': 0.100
      },
      'hmpe': {
        '1/4': 0.025, // kg/m (lighter than polyester)
        '5/16': 0.040,
        '3/8': 0.060
      }
    }
    
    const weightPerMeter = ropeWeights[ropeMaterial]?.[ropeDiameter] || 0.070
    const ropeWeightKg = perimeterM * weightPerMeter
    
    return {
      perimeterM,
      perimeterFt: perimeterM * 3.28084,
      weightPerMeter,
      ropeWeightKg,
      ropeWeightLbs: ropeWeightKg * 2.205
    }
  }
  
  const ropeData = calculateRopeWeight()
  const totalWeightWithRope = weight_kg + ropeData.ropeWeightKg
  
  // Calculate bale area from weight
  const baleWeightKg = parseFloat(baleWeight) || 0
  const baleAreaM2 = baleWeightKg > 0 ? baleWeightKg / weightPerM2 : 0
  const baleAreaFt2 = baleAreaM2 * 10.7639
  
      // Calculate length from bale area and height
      const baleLength = baleAreaM2 > 0 ? baleAreaM2 / (height * (unit === 'ft' ? 0.3048 : 1)) : 0

      // Save calculator data to localStorage for quote requests
      useEffect(() => {
        const calculatorData = {
          nettingType: nettingTypes[nettingType].name,
          length,
          height,
          unit,
          areaM2: m2,
          areaFt2: ft2,
          meshSize: mesh,
          pattern,
          windSpeed: V,
          dragCoefficient: Cd,
          weight: weight_kg,
          cost,
          ropeMaterial,
          ropeDiameter,
          solidity: solidity * 100,
          dragForce: F,
          totalDragForce: F * m2,
          ropeWeight: ropeData.ropeWeightKg,
          totalWeightWithRope: totalWeightWithRope
        }
        localStorage.setItem('nextultra-calculator-data', JSON.stringify(calculatorData))
      }, [nettingType, length, height, unit, m2, ft2, mesh, pattern, V, Cd, weight_kg, cost, ropeMaterial, ropeDiameter, solidity, F, ropeData.ropeWeightKg, totalWeightWithRope])

  // Export to Excel function
  const exportToExcel = () => {
    const exportData = [
      ['NEXTULTRA Netting Calculator Results', ''],
      ['Generated:', new Date().toLocaleString()],
      [''],
      ['NETTING SPECIFICATIONS', ''],
      ['Netting Type', nettingTypes[nettingType].name],
      ['Mesh Size', `${mesh} mm`],
      ['Weight per m²', `${nettingTypes[nettingType].weight_g_per_m2} g/m²`],
      ['Twine Diameter', `${twine} mm`],
      ['Pattern', pattern.charAt(0).toUpperCase() + pattern.slice(1)],
      [''],
      ['PANEL DIMENSIONS', ''],
      ['Unit', unit === 'm' ? 'Meters' : 'Feet'],
      ['Length', `${length} ${unit}`],
      ['Height', `${height} ${unit}`],
      ['Area', `${m2.toFixed(2)} m² (${ft2.toFixed(1)} ft²)`],
      [''],
      ['WIND CONDITIONS', ''],
      ['Wind Speed', `${V} m/s (${(V * 2.237).toFixed(1)} mph)`],
      ['Air Density', `${rho} kg/m³`],
      [''],
      ['ENGINEERING CALCULATIONS', ''],
      ['Solidity', `${(solidity*100).toFixed(2)}%`],
      ['Drag Coefficient', Cd.toFixed(3)],
      ['Drag Force per m²', `${F.toFixed(1)} N`],
      ['Total Drag Force', `${(F * m2).toFixed(1)} N`],
      [''],
      ['COST ANALYSIS', ''],
      ['Price per kg', `$${pricePerKg.toFixed(2)}`],
      ['Panel Weight', `${weight_kg.toFixed(2)} kg (${(weight_kg * 2.205).toFixed(1)} lbs)`],
      ['Material Cost', `$${cost.toFixed(2)}`],
      ['Cost per m²', `$${(cost / m2).toFixed(2)}`],
      [''],
      ['BORDER ROPE', ''],
      ['Material', ropeMaterial.charAt(0).toUpperCase() + ropeMaterial.slice(1)],
      ['Diameter', `${ropeDiameter} inch`],
      ['Perimeter', `${ropeData.perimeterM.toFixed(2)} m (${ropeData.perimeterFt.toFixed(1)} ft)`],
      ['Rope Weight', `${ropeData.ropeWeightKg.toFixed(2)} kg (${ropeData.ropeWeightLbs.toFixed(1)} lbs)`],
      ['Weight per meter', `${ropeData.weightPerMeter.toFixed(3)} kg/m`],
      [''],
      ['TOTAL WEIGHT WITH ROPE', ''],
      ['Total Weight', `${totalWeightWithRope.toFixed(2)} kg (${(totalWeightWithRope * 2.205).toFixed(1)} lbs)`],
    ]

    // Add bale analysis if bale weight is provided
    if (baleWeightKg > 0) {
      exportData.push(
        [''],
        ['BALE ANALYSIS', ''],
        ['Bale Weight', `${baleWeightKg.toFixed(1)} kg (${(baleWeightKg * 2.205).toFixed(1)} lbs)`],
        ['Total Area', `${baleAreaM2.toFixed(2)} m² (${baleAreaFt2.toFixed(1)} ft²)`],
        [`Length at ${height} ${unit}`, `${baleLength.toFixed(1)} ${unit}`],
        ['Bale Value', `$${(baleWeightKg * pricePerKg).toFixed(2)}`],
        ['Value per m²', `$${(baleWeightKg * pricePerKg / baleAreaM2).toFixed(2)}`]
      )
    }

    // Create workbook and worksheet
    const wb = XLSX.utils.book_new()
    const ws = XLSX.utils.aoa_to_sheet(exportData)
    
    // Set column widths
    ws['!cols'] = [
      { wch: 25 }, // Column A
      { wch: 20 }  // Column B
    ]
    
    // Add worksheet to workbook
    XLSX.utils.book_append_sheet(wb, ws, 'NEXTULTRA Results')
    
    // Generate filename with timestamp
    const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-')
    const filename = `NEXTULTRA_Calculator_${timestamp}.xlsx`
    
    // Save file
    XLSX.writeFile(wb, filename)
  }

  return (
    <div className="card">
      <div className="flex justify-end items-center mb-6">
            <button 
              onClick={exportToExcel}
              className="btn flex items-center gap-2"
            >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
          </svg>
          Export to Excel
        </button>
      </div>
      
      {/* Input Controls */}
      <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Netting Specifications</h3>
          
          <div>
            <label className="label">Netting Type</label>
            <select className="input" value={nettingType} onChange={e=>setNettingType(e.target.value)}>
              <option value="baseball">Baseball Spectator (89mm mesh)</option>
              <option value="golf">Golf Netting (50.6mm mesh)</option>
            </select>
          </div>

          <div>
            <label className="label">Twine diameter (mm)</label>
            <input 
              className="input" 
              type="number" 
              step="0.01"
              value={twine} 
              onChange={e=>setTwine(parseFloat(e.target.value))}
            />
          </div>

          <div>
            <label className="label">Pattern</label>
            <select className="input" value={pattern} onChange={e=>setPattern(e.target.value)}>
              <option value="square">Square</option>
              <option value="diamond">Diamond</option>
            </select>
          </div>

          <div>
            <label className="label">Price per kg (USD)</label>
            <input 
              className="input" 
              type="number" 
              step="0.01" 
              value={pricePerKg} 
              onChange={e=>setPricePerKg(parseFloat(e.target.value))}
            />
            <p className="text-xs text-gray-500 mt-1">For demonstration purposes. Users can estimate their own cost using the calculator for a project.</p>
          </div>
        </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Panel Dimensions</h3>
          
          <div>
            <label className="label">Unit</label>
            <select className="input" value={unit} onChange={e=>setUnit(e.target.value)}>
              <option value="m">Meters</option>
              <option value="ft">Feet</option>
            </select>
          </div>

          <div>
            <label className="label">Length</label>
            <input 
              className="input" 
              type="number" 
              value={length} 
              onChange={e=>setLength(parseFloat(e.target.value))}
            />
          </div>

          <div>
            <label className="label">Height</label>
            <input 
              className="input" 
              type="number" 
              value={height} 
              onChange={e=>setHeight(parseFloat(e.target.value))}
            />
          </div>

          <div>
            <label className="label">Bale Weight (kg)</label>
            <input 
              className="input" 
              type="number" 
              step="0.1"
              placeholder="Enter bale weight"
              value={baleWeight} 
              onChange={e=>setBaleWeight(e.target.value)}
            />
             <p className="text-xs text-gray-500 mt-1">Calculate total area from bale weight</p>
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
      </div>

       {/* Wind Conditions */}
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Wind Conditions</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="label">Wind speed (m/s)</label>
            <input 
              className="input" 
              type="number" 
              value={V} 
              onChange={e=>setV(parseFloat(e.target.value))}
            />
          </div>
          <div>
            <label className="label">Air density ρ (kg/m³)</label>
            <input 
              className="input" 
              type="number" 
              step="0.001"
              value={rho} 
              onChange={e=>setRho(parseFloat(e.target.value))}
            />
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="mt-8 grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Netting Properties</h3>
           <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-900">Type:</span>
              <span className="font-mono text-gray-900">{nettingTypes[nettingType].name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-900">Mesh size:</span>
              <span className="font-mono text-gray-900">{mesh} mm</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-900">Weight per m²:</span>
              <span className="font-mono text-gray-900">{nettingTypes[nettingType].weight_g_per_m2} g/m²</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-900">Pattern:</span>
              <span className="font-mono text-gray-900 capitalize">{pattern}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-900">Solidity:</span>
              <span className="font-mono text-gray-900">{(solidity*100).toFixed(2)}%</span>
            </div>
          </div>
        </div>

            <div className="space-y-4">
              <h3 className="text-lg font-medium text-gray-900">Wind Analysis</h3>
           <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-900">Wind speed:</span>
              <span className="font-mono text-gray-900">{V} m/s ({(V * 2.237).toFixed(1)} mph)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-900">Drag coefficient:</span>
              <span className="font-mono text-gray-900">{Cd.toFixed(3)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-900">Drag force per m²:</span>
              <span className="font-mono text-gray-900">{F.toFixed(1)} N</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-900">Total drag force:</span>
              <span className="font-mono text-gray-900">{(F * m2).toFixed(1)} N</span>
            </div>
          </div>
        </div>
      </div>

      {/* Bale Analysis */}
          {baleWeightKg > 0 && (
            <div className="mt-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">Bale Analysis</h3>
           <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
               <div className="text-center">
                 <div className="text-sm text-gray-900 font-medium">Bale Weight</div>
                 <div className="font-mono text-lg text-gray-900">{baleWeightKg.toFixed(1)} kg</div>
                 <div className="font-mono text-sm text-gray-900">{(baleWeightKg * 2.205).toFixed(1)} lbs</div>
               </div>
               <div className="text-center">
                 <div className="text-sm text-gray-900 font-medium">Total Area</div>
                 <div className="font-mono text-lg text-gray-900">{baleAreaM2.toFixed(2)} m²</div>
                 <div className="font-mono text-sm text-gray-900">{baleAreaFt2.toFixed(1)} ft²</div>
               </div>
               <div className="text-center">
                 <div className="text-sm text-gray-900 font-medium">Length at {height} {unit}</div>
                 <div className="font-mono text-lg text-gray-900">{baleLength.toFixed(1)} {unit}</div>
                 <div className="font-mono text-sm text-gray-900">{unit === 'ft' ? (baleLength * 0.3048).toFixed(1) + ' m' : (baleLength * 3.28084).toFixed(1) + ' ft'}</div>
               </div>
               <div className="text-center">
                 <div className="text-sm text-gray-900 font-medium">Bale Value</div>
                 <div className="font-mono text-lg text-gray-900 font-semibold">${(baleWeightKg * pricePerKg).toFixed(2)}</div>
                 <div className="font-mono text-sm text-gray-900">${(baleWeightKg * pricePerKg / baleAreaM2).toFixed(2)}/m²</div>
               </div>
            </div>
          </div>
        </div>
      )}

       {/* Area and Cost */}
          <div className="mt-6">
            <h3 className="text-lg font-medium text-gray-900 mb-4">Panel Area & Cost Analysis</h3>
         <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Panel Area</div>
              <div className="font-mono text-lg text-gray-900">{m2.toFixed(2)} m²</div>
              <div className="font-mono text-sm text-gray-900">{ft2.toFixed(1)} ft²</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Netting Weight</div>
              <div className="font-mono text-lg text-gray-900">{weight_kg.toFixed(2)} kg</div>
              <div className="font-mono text-sm text-gray-900">{(weight_kg * 2.205).toFixed(1)} lbs</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Material Cost</div>
              <div className="font-mono text-lg text-gray-900 font-semibold">${cost.toFixed(2)}</div>
              <div className="font-mono text-sm text-gray-900">${(cost / m2).toFixed(2)}/m²</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Price per kg</div>
              <div className="font-mono text-lg text-gray-900">${pricePerKg.toFixed(2)}</div>
              <div className="font-mono text-sm text-gray-900">per kg</div>
            </div>
          </div>
        </div>
      </div>

      {/* Rope Border Analysis */}
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Rope Border Analysis</h3>
        <div className="bg-gray-50 border border-gray-200 rounded-xl p-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Rope Material</div>
              <div className="font-mono text-lg text-gray-900 capitalize">{ropeMaterial}</div>
              <div className="font-mono text-sm text-gray-900">{ropeDiameter}" diameter</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Perimeter</div>
              <div className="font-mono text-lg text-gray-900">{ropeData.perimeterM.toFixed(2)} m</div>
              <div className="font-mono text-sm text-gray-900">{ropeData.perimeterFt.toFixed(1)} ft</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Rope Weight</div>
              <div className="font-mono text-lg text-gray-900">{ropeData.ropeWeightKg.toFixed(2)} kg</div>
              <div className="font-mono text-sm text-gray-900">{ropeData.ropeWeightLbs.toFixed(1)} lbs</div>
            </div>
            <div className="text-center">
              <div className="text-sm text-gray-900 font-medium">Weight per meter</div>
              <div className="font-mono text-lg text-gray-900">{ropeData.weightPerMeter.toFixed(3)} kg/m</div>
              <div className="font-mono text-sm text-gray-900">{(ropeData.weightPerMeter * 2.205).toFixed(3)} lbs/ft</div>
            </div>
          </div>
        </div>
      </div>

      {/* Total Weight with Rope */}
      <div className="mt-6">
        <h3 className="text-lg font-medium text-gray-900 mb-4">Total Weight with Rope Border</h3>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
          <div className="text-center">
            <div className="text-sm text-gray-900 font-medium mb-2">Complete Panel Weight (Netting + Rope Border)</div>
            <div className="font-mono text-2xl text-gray-900 font-bold">{totalWeightWithRope.toFixed(2)} kg</div>
            <div className="font-mono text-lg text-gray-900">{(totalWeightWithRope * 2.205).toFixed(1)} lbs</div>
            <div className="text-xs text-gray-600 mt-2">
              Netting: {weight_kg.toFixed(2)} kg + Rope: {ropeData.ropeWeightKg.toFixed(2)} kg
            </div>
          </div>
        </div>
      </div>

          {/* 2D CAD Visualization */}
          <div className="mt-8" id="netting-cad">
            <NettingCAD 
              length={length} 
              height={height} 
              unit={unit} 
              ropeMaterial={ropeMaterial} 
              ropeDiameter={ropeDiameter}
              pattern={pattern}
              meshSize={mesh}
            />
          </div>
    </div>
  )
}

