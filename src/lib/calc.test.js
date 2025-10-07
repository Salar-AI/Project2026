import { describe, it, expect } from 'vitest'
import { soliditySimple, solidityAdvanced, solidityDiamond, soliditySquare, dragCoefficient, dragForcePerM2, areaSq, estimateWeightCost, getNettingWeight, getNettingMesh, nettingTypes } from './calc.js'

describe('solidity calculators', () => {
  it('simple solidity for 0.8mm / 40mm ≈ 0.04', () => {
    expect(soliditySimple(0.8, 40)).toBeCloseTo(0.04, 5)
  })
  it('advanced solidity for 0.8/40 ≈ 0.0396', () => {
    expect(solidityAdvanced(0.8, 40)).toBeCloseTo(0.0396, 4)
  })
  it('handles zero/invalid safely', () => {
    expect(soliditySimple(0.8, 0)).toBe(0)
    expect(solidityAdvanced(-1, -1)).toBe(0)
  })
  it('caps simple solidity at 0.95', () => {
    expect(soliditySimple(100, 1)).toBe(0.95)
  })
  it('diamond pattern solidity for 1.15mm / 40mm', () => {
    expect(solidityDiamond(1.15, 40)).toBeCloseTo(0.0694, 4)
  })
  it('square pattern solidity for 1.15mm / 40mm', () => {
    expect(soliditySquare(1.15, 40)).toBeCloseTo(0.0575, 4)
  })
})

describe('NEXTULTRA netting types', () => {
  it('baseball spectator netting specifications', () => {
    expect(nettingTypes.baseball.mesh_mm).toBe(89)
    expect(nettingTypes.baseball.weight_g_per_m2).toBe(29.35)
    expect(getNettingWeight('baseball')).toBeCloseTo(0.02935, 5) // Convert to kg/m²
    expect(getNettingMesh('baseball')).toBe(89)
  })
  it('golf netting specifications', () => {
    expect(nettingTypes.golf.mesh_mm).toBe(50.6)
    expect(nettingTypes.golf.weight_g_per_m2).toBe(52)
    expect(getNettingWeight('golf')).toBeCloseTo(0.052, 3) // Convert to kg/m²
    expect(getNettingMesh('golf')).toBe(50.6)
  })
})

describe('drag model', () => {
  it('Cd baseline scales with solidity', () => {
    const Cd = dragCoefficient(0.04, 1.1) // 1.1 * (1 + 0.3*0.04) = 1.1132
    expect(Cd).toBeCloseTo(1.1132, 4)
  })
  it('drag force per m² at 1.225 kg/m³, 20 m/s, Cd≈1.1132 ≈ 272.7 N', () => {
    const Cd = 1.1132
    const F = dragForcePerM2(1.225, 20, Cd)
    expect(F).toBeCloseTo(272.7, 1)
  })
})

describe('area and cost', () => {
  it('converts 10ft x 5ft to ~4.645 m² and 50 ft²', () => {
    const { m2, ft2 } = areaSq(10, 5, 'ft')
    expect(ft2).toBeCloseTo(50, 4)
    expect(m2).toBeCloseTo(4.645, 3)
  })
  it('estimates weight and cost', () => {
    const { m2 } = areaSq(30, 10, 'm')
    const { weight_kg, cost } = estimateWeightCost(m2, 0.18, 19.5)
    expect(weight_kg).toBeCloseTo(54, 0) // 300 m² * 0.18
    expect(cost).toBeCloseTo(1053, 0)   // 54 kg * 19.5
  })
})
