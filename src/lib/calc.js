// Netting types with specific specifications
export const nettingTypes = {
  baseball: {
    name: 'Baseball Spectator',
    mesh_mm: 89,
    weight_g_per_m2: 29.35,
    description: '3.5 inch mesh (89mm)'
  },
  golf: {
    name: 'Golf Netting',
    mesh_mm: 50.6,
    weight_g_per_m2: 52,
    description: '2 inch mesh (50.6mm)'
  }
}

export function getNettingWeight(nettingType){
  if(!nettingTypes[nettingType]) return 0
  return nettingTypes[nettingType].weight_g_per_m2 / 1000 // Convert to kg/m²
}

export function getNettingMesh(nettingType){
  if(!nettingTypes[nettingType]) return 0
  return nettingTypes[nettingType].mesh_mm
}

export function soliditySimple(twine_mm, mesh_mm){
  if(!mesh_mm || mesh_mm <= 0 || twine_mm < 0) return 0
  return Math.min(Math.max((twine_mm * 2) / mesh_mm, 0), 0.95)
}

export function solidityAdvanced(twine_mm, mesh_mm){
  if(!mesh_mm || mesh_mm <= 0 || twine_mm < 0) return 0
  const r = Math.max(1 - (twine_mm/mesh_mm), 0)
  return 1 - r*r
}

export function solidityDiamond(twine_mm, mesh_mm){
  if(!mesh_mm || mesh_mm <= 0 || twine_mm < 0) return 0
  // Diamond pattern has different solidity calculation
  return Math.min(Math.max((twine_mm * 2.414) / mesh_mm, 0), 0.95)
}

export function soliditySquare(twine_mm, mesh_mm){
  if(!mesh_mm || mesh_mm <= 0 || twine_mm < 0) return 0
  // Square pattern solidity
  return Math.min(Math.max((twine_mm * 2) / mesh_mm, 0), 0.95)
}

export function dragCoefficient(solidity, Cd0 = 1.1){
  if (solidity < 0) solidity = 0
  return Cd0 * (1 + 0.3 * solidity)
}

export function dragForcePerM2(rho, V, Cd){
  // F = 0.5 * rho * V^2 * Cd (per m^2)
  return 0.5 * rho * V * V * Cd
}

export function areaSq(length, height, unit='m'){
  // length, height in meters if unit==='m', else feet
  let L = Number(length) || 0
  let H = Number(height) || 0
  if(unit==='ft'){
    const mPerFt = 0.3048
    L *= mPerFt
    H *= mPerFt
  }
  const m2 = L * H
  const ft2 = m2 * 10.7639
  return { m2, ft2 }
}

export function estimateWeightCost(area_m2, weight_per_m2, price_per_kg){
  const weight_kg = (Number(area_m2)||0) * (Number(weight_per_m2)||0)
  const cost = weight_kg * (Number(price_per_kg)||0)
  return { weight_kg, cost }
}
