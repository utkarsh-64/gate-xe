# XE-E Thermodynamics

Air properties used throughout: R = 0.287 kJ/(kg·K), c_p = 1.005 kJ/(kg·K), c_v = 0.718 kJ/(kg·K), γ = 1.4. Always use kelvin in ratios, logarithms and efficiencies.

---

## E.1 Basic concepts and work

- **System types:** closed (fixed mass), open (control volume, mass crosses the boundary), isolated (no mass or energy exchange).
- **Properties:** intensive (T, p, specific volume) do not depend on mass; extensive (V, U, H, S) do. Properties are point functions; **work and heat are path functions**.
- **State postulate:** two independent intensive properties fix the state of a simple compressible pure substance.
- **Quasi-static process:** a sequence of equilibrium states; only then is W = ∫p dV meaningful.
- **Zeroth law:** two bodies in thermal equilibrium with a third are in equilibrium with each other, which is the basis of thermometry. A linear temperature scale maps the ice and steam points: reading = a + (b − a) × t/100.

**Boundary work for common processes**

| Process | Work done by the system |
|---|---|
| Constant volume | 0 |
| Constant pressure | p(V₂ − V₁) |
| Isothermal (ideal gas) | p₁V₁ ln(V₂/V₁) = mRT ln(p₁/p₂) |
| Polytropic pVⁿ = constant (n ≠ 1) | (p₁V₁ − p₂V₂)/(n − 1) |

Work done **by** the system is positive; compression work is negative.

### Worked examples

**Example 1.** Air at 100 kPa and 0.5 m³ is compressed isothermally to 0.1 m³. W = 100 × 0.5 × ln 0.2 = **−80.5 kJ** (work done on the gas).

**Example 2.** A scale reads 20 at the ice point and 140 at the steam point. At 50 °C it reads 20 + 120 × 0.5 = **80**.

---

## E.2 First law: closed systems and ideal gases

- **First law for a closed system:** Q − W = ΔU (+ ΔKE + ΔPE). For a cycle, ∮δQ = ∮δW.
- **Ideal gas:** pv = RT. Internal energy and enthalpy depend on temperature only: ΔU = mc_vΔT and ΔH = mc_pΔT, **for any process**.
- **Mayer's relation:** c_p − c_v = R; γ = c_p/c_v.
- **Reversible adiabatic (isentropic) process:** pV^γ = constant, so T₂/T₁ = (V₁/V₂)^(γ−1) = (p₂/p₁)^((γ−1)/γ).
- **Polytropic process:** pVⁿ = constant; heat transfer Q = W(γ − n)/(γ − 1).
- **Free expansion** into a vacuum: Q = 0 and W = 0, so ΔU = 0, and an ideal gas keeps its temperature.

### Worked examples

**Example 1.** Air at 300 K is compressed isentropically with volume ratio 8. T₂ = 300 × 8^0.4 = **689.2 K**. Work input per kg = c_v(T₂ − T₁) = 0.718 × 389.2 = **279.5 kJ/kg**.

**Example 2.** 2 kg of air is compressed polytropically (n = 1.3) from 300 K to 500 K. W = mR(T₁ − T₂)/(n − 1) = 2 × 0.287 × (−200)/0.3 = −382.7 kJ; ΔU = 2 × 0.718 × 200 = 287.2 kJ; Q = ΔU + W = **−95.5 kJ** (heat is rejected).

---

## E.3 First law: open systems (steady flow)

**Steady-flow energy equation (per kg):**
q − w = (h₂ − h₁) + (V₂² − V₁²)/2 + g(z₂ − z₁).
Remember that V²/2 is in J/kg, so divide by 1000 to combine with h in kJ/kg.

| Device | Simplified equation |
|---|---|
| Nozzle (adiabatic, no work) | V₂ = √(V₁² + 2(h₁ − h₂)) with h in J/kg |
| Diffuser | the reverse of a nozzle: velocity falls, enthalpy rises |
| Turbine (adiabatic) | w = h₁ − h₂ (plus any kinetic-energy change) |
| Compressor or pump (adiabatic) | w_in = h₂ − h₁; pump w ≈ vΔp for a liquid |
| Throttling valve | h₁ = h₂ |
| Heat exchanger | ṁ_hot Δh_hot = ṁ_cold Δh_cold |
| Mixing chamber | ṁ₁h₁ + ṁ₂h₂ = (ṁ₁ + ṁ₂)h₃ |

- Power = ṁ × (specific work). Mass balance: ṁ = ρAV.
- **Isentropic efficiency:** turbine η = (h₁ − h₂)/(h₁ − h₂s); compressor η = (h₂s − h₁)/(h₂ − h₁).

### Worked examples

**Example 1.** Steam enters a nozzle nearly at rest and drops 200 kJ/kg in enthalpy: V₂ = √(2 × 200 000) = **632.5 m/s**.

**Example 2.** A pump raises the pressure of 2 kg/s of water by 5 MPa (v = 0.001 m³/kg): w = 0.001 × 5000 = 5 kJ/kg, power = **10 kW**.

**Example 3.** An air compressor (η = 0.85) takes 1 kg/s at 300 K through a pressure ratio of 6. T₂s = 300 × 6^0.2857 = 500.6 K; T₂ = 300 + 200.6/0.85 = 536.0 K; power = 1.005 × 236.0 = **237.2 kW**.

---

## E.4 Second law and Carnot cycles

- **Kelvin–Planck:** no cyclic device can convert all the heat it receives into work.
- **Clausius:** heat cannot flow from cold to hot without external work.
- **Carnot cycle:** two reversible isotherms and two reversible adiabats. All reversible engines between the same two reservoirs have the same efficiency, and no engine beats it.

| Device | Performance (reversible) |
|---|---|
| Heat engine | η = W/Q_H = 1 − T_L/T_H |
| Refrigerator | COP_R = Q_L/W = T_L/(T_H − T_L) |
| Heat pump | COP_HP = Q_H/W = T_H/(T_H − T_L) = COP_R + 1 |

- **Clausius inequality:** ∮δQ/T ≤ 0. Equal to 0: reversible; less than 0: irreversible but possible; greater than 0: impossible.
- **Engines in series** between T₁ and T₃ through T: equal efficiency ⇒ T = √(T₁T₃); equal work ⇒ T = (T₁ + T₃)/2.
- The **thermodynamic temperature scale** is defined by Q_H/Q_L = T_H/T_L for reversible engines.

### Worked examples

**Example 1.** An engine between 1000 K and 300 K has a maximum efficiency of **0.70**. A claimed engine receiving 1000 kJ and producing 750 kJ is impossible: ∮δQ/T = 1000/1000 − 250/300 = +0.167 kJ/K > 0.

**Example 2.** A refrigerator between −10 °C and 35 °C: COP = 263.15/45 = **5.85**; as a heat pump it would have COP 308.15/45 = 6.85.

---

## E.5 Entropy

- Definition: dS = δQ_rev/T. Entropy is a property.
- **Increase of entropy principle:** S_gen = ΔS_system + ΔS_surroundings ≥ 0; S_gen = 0 only for reversible processes.
- **Ideal gas:** Δs = c_p ln(T₂/T₁) − R ln(p₂/p₁) = c_v ln(T₂/T₁) + R ln(v₂/v₁).
- **Solids and liquids:** ΔS = mc ln(T₂/T₁).
- **Reservoir** at T receiving Q: ΔS = Q/T. Heat Q flowing from T_H to T_L directly generates S_gen = Q/T_L − Q/T_H.
- A reversible adiabatic process is **isentropic**. An irreversible adiabatic process always increases entropy.
- **T–s diagram:** the area under a reversible process curve is the heat transferred.

### Worked examples

**Example 1.** Air from 300 K, 100 kPa to 600 K, 500 kPa: Δs = 1.005 ln 2 − 0.287 ln 5 = 0.6966 − 0.4619 = **0.2347 kJ/(kg·K)**.

**Example 2.** 1000 kJ flows from a reservoir at 800 K to one at 300 K: S_gen = 1000/300 − 1000/800 = **2.083 kJ/K**.

**Example 3.** 1 kg of water at 20 °C and 1 kg at 80 °C mix adiabatically. Final 50 °C. S_gen = 4.18[ln(323.15/293.15) + ln(323.15/353.15)] = 4.18 × (0.0974 − 0.0888) = **0.036 kJ/K**.

---

## E.6 Exergy (availability) and irreversibility

- **Exergy** is the maximum useful work obtainable as a system comes into equilibrium with the environment (the dead state, T₀ and p₀). It is destroyed by irreversibilities, unlike energy, which is conserved.
- Exergy of heat Q available at T: Q(1 − T₀/T). The rest, QT₀/T, is unavailable energy.
- **Gouy–Stodola theorem:** exergy destroyed (irreversibility) I = T₀ S_gen.
- Closed-system exergy: φ = (u − u₀) + p₀(v − v₀) − T₀(s − s₀). Flow exergy: ψ = (h − h₀) − T₀(s − s₀) + V²/2 + gz.
- **Second-law efficiency** = actual useful output/maximum possible (for an engine, η_th/η_Carnot).

### Worked example

1000 kJ of heat is available at 800 K with surroundings at 300 K: exergy = 1000(1 − 300/800) = **625 kJ**. If this heat is simply transferred to the surroundings at 300 K, the irreversibility is T₀S_gen = 300 × 2.083 = **625 kJ**: all of the exergy is destroyed.

---

## E.7 Pure substances and gas mixtures

- Phases: compressed liquid, saturated liquid (f), wet mixture, saturated vapour (g), superheated vapour. In the wet region, p and T are not independent (T = T_sat(p)).
- **Quality** (dryness fraction) x = m_vapour/m_total. For any specific property y (v, u, h, s): y = y_f + x y_fg = (1 − x)y_f + x y_g.
- **Critical point:** liquid and vapour become identical, h_fg = 0 (water: 22.06 MPa, 374 °C). **Triple point:** three phases coexist, zero degrees of freedom (water: 0.6117 kPa, 0.01 °C).
- **Clausius–Clapeyron equation:** dp/dT = h_fg/(T v_fg). With ideal vapour and constant h_fg: ln(p₂/p₁) = (h_fg/R)(1/T₁ − 1/T₂).
- **Compressibility factor** Z = pv/(RT); Z = 1 for an ideal gas.
- **Ideal gas mixtures:** mole fraction yᵢ = nᵢ/n. Dalton: partial pressure pᵢ = yᵢ p. Amagat: partial volume Vᵢ = yᵢ V. R_mix = R̄ × (total moles)/(total mass), with R̄ = 8.314 kJ/(kmol·K).
- **Thermodynamic relations:** Maxwell relations, for example (∂s/∂v)_T = (∂p/∂T)_v; Joule–Thomson coefficient μ_JT = (∂T/∂p)_h, which is zero for an ideal gas.

### Worked examples

**Example 1.** Wet steam at 100 kPa (h_f = 417.4, h_fg = 2258 kJ/kg) with x = 0.9: h = 417.4 + 0.9 × 2258 = **2449.6 kJ/kg**.

**Example 2.** 2 kg of N₂ (M = 28) and 1 kg of He (M = 4) at 200 kPa. Moles 0.0714 and 0.25; y_He = 0.25/0.3214 = 0.778, so p_He = **155.6 kPa**, even though helium is only a third of the mass.

---

## E.8 Power cycles

| Cycle | Heat addition | Air-standard efficiency |
|---|---|---|
| Otto (petrol engine) | constant volume | 1 − 1/r^(γ−1) |
| Diesel | constant pressure | 1 − (1/r^(γ−1)) × (r_c^γ − 1)/(γ(r_c − 1)) |
| Brayton (gas turbine) | constant pressure, steady flow | 1 − 1/r_p^((γ−1)/γ) |
| Rankine (steam) | boiler at constant pressure | (w_turbine − w_pump)/q_in |

- r = compression ratio, r_c = cut-off ratio, r_p = pressure ratio.
- For the same compression ratio and heat input: η_Otto > η_Dual > η_Diesel. For the same peak pressure and temperature, the order reverses.
- **Brayton:** net work = c_p[(T₃ − T₄) − (T₂ − T₁)]; back work ratio = compressor work/turbine work. Regeneration, reheat and intercooling improve it.
- **Rankine:** q_in = h₃ − h₂ with h₂ = h₁ + w_pump. Efficiency rises with higher boiler pressure and temperature (superheat), lower condenser pressure, reheat and regeneration (feedwater heating).

### Worked examples

**Example 1.** Otto cycle with r = 8: η = 1 − 1/8^0.4 = 1 − 0.4353 = **0.565**.

**Example 2.** Brayton cycle with r_p = 8: η = 1 − 1/8^0.2857 = **0.448**.

**Example 3.** Rankine cycle: h₁ = 191.8, w_pump = 8, h₃ = 3375, h₄ = 2200 kJ/kg. h₂ = 199.8; net work = 1175 − 8 = 1167 kJ/kg; q_in = 3375 − 199.8 = 3175.2 kJ/kg; **η = 0.368**.

---

## E.9 Refrigeration and psychrometry

**Vapour-compression refrigeration**
- States: 1 evaporator exit (saturated vapour), 2 compressor exit, 3 condenser exit (saturated liquid), 4 after the throttle (h₄ = h₃).
- Refrigerating effect = h₁ − h₄; compressor work = h₂ − h₁; **COP = (h₁ − h₄)/(h₂ − h₁)**.
- Capacity = ṁ(h₁ − h₄); 1 tonne of refrigeration (TR) = 3.517 kW.
- COP falls as the condenser temperature rises or the evaporator temperature drops. Subcooling raises it.

**Psychrometry (moist air)**
- **Specific humidity** ω = 0.622 p_v/(p − p_v) (kg water per kg dry air).
- **Relative humidity** φ = p_v/p_sat(T).
- **Dew point:** the temperature at which the air becomes saturated when cooled at constant ω (φ = 100%).
- Processes: sensible heating or cooling (ω constant, φ changes), cooling and dehumidification (below the dew point), heating with humidification, adiabatic saturation and evaporative cooling (wet-bulb temperature constant, ω rises), adiabatic mixing.

### Worked examples

**Example 1.** h₁ = 395, h₂ = 430, h₃ = h₄ = 250 kJ/kg: COP = 145/35 = **4.14**. With 0.1 kg/s, capacity = **14.5 kW** (4.1 TR).

**Example 2.** Air at 101.325 kPa and 25 °C (p_sat = 3.169 kPa) with φ = 60%: p_v = 1.901 kPa, **ω = 0.622 × 1.901/99.42 = 0.0119 kg/kg**.

---

## E.10 Practice questions

1. A Carnot engine has efficiency 0.4 and rejects heat at 27 °C. Find the source temperature.
2. Air (1 kg) is heated at constant pressure from 300 K to 400 K. Find Q.
3. Steam enters a turbine at 3200 kJ/kg and leaves at 2400 kJ/kg; flow 5 kg/s, adiabatic. Find the power.
4. Find the entropy change of 2 kg of water heated from 300 K to 360 K (c = 4.18 kJ/(kg·K)).
5. An Otto cycle has efficiency 0.6. Find its compression ratio.
6. A heat pump has COP 4 and draws 2 kW. How much heat does it deliver?
7. Wet steam has h = 2000 kJ/kg with h_f = 400 and h_fg = 2200 kJ/kg. Find the quality.
8. Two reversible engines in series between 900 K and 400 K have equal efficiency. Find the intermediate temperature.

### Answers

1. **500 K (227 °C).** T_H = 300/(1 − 0.4).
2. **100.5 kJ.** mc_pΔT.
3. **4000 kW.** 5 × 800.
4. **1.524 kJ/K.** 2 × 4.18 × ln 1.2.
5. **9.88.** r^0.4 = 2.5, r = 2.5^2.5.
6. **8 kW.**
7. **0.727.** (2000 − 400)/2200.
8. **600 K.** √(900 × 400).
