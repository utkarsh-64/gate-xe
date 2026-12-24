# XE-D Solid Mechanics

---

## D.1 Statics: equilibrium, friction and trusses

- **Equilibrium** of a rigid body in a plane: ΣFₓ = 0, ΣF_y = 0, ΣM = 0 (about any point). Always draw the **free-body diagram** first, showing every support reaction.
- Supports: roller (1 reaction, normal), pin (2 reactions), fixed (2 forces + 1 moment).
- A **two-force member** carries equal, opposite, collinear forces. A **three-force member** in equilibrium has its three forces concurrent (or parallel).
- **Friction:** static friction F ≤ μₛN, kinetic F = μₖN. Angle of friction φ = tan⁻¹μ. A block on an incline starts to slide when tan θ > μ.
  - Force to push a block up an incline at constant speed: mg(sin θ + μ cos θ).
  - Force to stop it sliding down: mg(sin θ − μ cos θ).
- **Trusses** (pin-jointed, loads at joints): every member is a two-force member. Simple plane truss: m = 2j − 3.
  - Method of joints: equilibrium at each joint, starting where at most two forces are unknown.
  - Method of sections: cut through at most three members and take moments to find a force directly.
  - **Zero-force members:** at an unloaded joint with two non-collinear members, both are zero; with three members, two of them collinear, the third is zero.
- **Principle of virtual work:** for a system in equilibrium, the total virtual work of the applied forces is zero for any compatible virtual displacement.

### Worked examples

**Example 1.** A 10 kg block on a 30° incline with μ = 0.2. Force to push it up: 98.1 × (0.5 + 0.2 × 0.866) = 98.1 × 0.673 = **66.0 N**. Since tan 30° = 0.577 > 0.2, it slides down if left alone.

**Example 2.** A symmetric two-member truss, members at 30° to the horizontal, carries 100 kN at the apex. At the apex: 2F sin 30° = 100, so **F = 100 kN** (compression). Each pin support provides a horizontal reaction F cos 30° = 86.6 kN.

**Example 3.** A simply supported beam of span 6 m carries 30 kN at 2 m from A. Moments about B: R_A = 30 × 4/6 = **20 kN**, R_B = 10 kN.

---

## D.2 Dynamics

- **Kinematics:** v = u + at, s = ut + ½at², v² = u² + 2as. Projectile range R = u² sin 2θ/g, maximum at 45°.
- **Newton's second law:** ΣF = ma; for rotation about a fixed axis ΣM = Iα.
- Moments of inertia: rod about its centre mL²/12, about an end mL²/3; disc mr²/2; ring mr²; solid sphere 2mr²/5. Parallel axis: I = I_G + md².
- **Work–energy:** work done = change in kinetic energy, ½mv² + ½Iω².
- **Impulse–momentum:** FΔt = Δ(mv). Momentum is conserved when no external impulse acts.
- **Collisions:** coefficient of restitution e = (v₂ − v₁)/(u₁ − u₂). e = 1 is perfectly elastic (kinetic energy conserved); e = 0 is perfectly plastic (bodies move together).
- **Rolling without slipping** down an incline: a = g sin θ/(1 + k²/r²), with k²/r² = 1/2 (solid cylinder), 1 (ring), 2/5 (solid sphere), 2/3 (hollow sphere).

### Worked examples

**Example 1.** A 2 kg ball at 6 m/s hits a stationary 4 kg ball, e = 0.5.
Momentum: 2v₁ + 4v₂ = 12. Restitution: v₂ − v₁ = 3. Solving: **v₁ = 0, v₂ = 3 m/s**.

**Example 2.** A solid sphere rolls down a 30° incline: a = 9.81 × 0.5/1.4 = **3.50 m/s²**, regardless of its mass and radius.

**Example 3.** A 5 kg mass is dropped 0.2 m onto a spring with k = 2000 N/m. Energy: mg(h + x) = ½kx² gives 1000x² − 49.05x − 9.81 = 0, so x = (49.05 + √41 646)/2000 = **0.127 m** (positive root).

---

## D.3 Stress, strain and elastic constants

- Normal stress σ = P/A; normal strain ε = δ/L; Hooke's law σ = Eε. Axial deformation **δ = PL/(AE)**.
- Shear stress τ = V/A; shear strain γ; τ = Gγ.
- Poisson's ratio ν = −ε_lateral/ε_axial; 0 ≤ ν ≤ 0.5 for ordinary materials (0.5 = incompressible).
- **Elastic constants:** E = 2G(1 + ν) = 3K(1 − 2ν), and E = 9KG/(3K + G).
- **Generalised Hooke's law:** εₓ = [σₓ − ν(σ_y + σ_z)]/E, etc. Volumetric strain ε_v = εₓ + ε_y + ε_z.
- **Bars in series** carry the same load; deformations add. **Bars in parallel** (composite) share the load and have equal strain: σ₁/E₁ = σ₂/E₂.
- **Thermal stress:** free expansion αΔTL; if fully prevented, σ = EαΔT. If a gap Δ is allowed, σ = E(αΔTL − Δ)/L.
- **Thin cylinders** (t < d/20): hoop σ_h = pd/(2t), longitudinal σ_l = pd/(4t). Thin spheres: σ = pd/(4t).

### Worked examples

**Example 1.** A steel rod, 2 m long, 20 mm diameter, E = 200 GPa, carries 50 kN. A = 314.2 mm². δ = 50 000 × 2000/(314.2 × 200 000) = **1.59 mm**.

**Example 2.** A steel rail (E = 200 GPa, α = 12 × 10⁻⁶/K) is fixed at both ends and heated 50 K: σ = **120 MPa** compression.

**Example 3.** A thin cylinder, d = 1000 mm, t = 10 mm, p = 2 MPa: hoop **100 MPa**, longitudinal **50 MPa**.

---

## D.4 Stress transformation and failure theories

**Plane stress transformation**
- σ_θ = (σₓ + σ_y)/2 + (σₓ − σ_y)/2 · cos 2θ + τₓᵧ sin 2θ.
- **Principal stresses:** σ₁,₂ = (σₓ + σ_y)/2 ± √[((σₓ − σ_y)/2)² + τₓᵧ²]. There is no shear stress on principal planes.
- Principal plane angle: tan 2θ_p = 2τₓᵧ/(σₓ − σ_y).
- **Maximum in-plane shear stress** = radius of Mohr's circle = (σ₁ − σ₂)/2, on planes at 45° to the principal planes.
- **Mohr's circle:** centre ((σₓ + σ_y)/2, 0), radius R. Pure shear τ gives σ₁ = τ, σ₂ = −τ.
- In plane stress the third principal stress is 0, so the absolute maximum shear is max(|σ₁ − σ₂|, |σ₁|, |σ₂|)/2.

**Failure theories** (σ₁ ≥ σ₂ ≥ σ₃, yield strength σ_y)

| Theory | Failure when | Suited to |
|---|---|---|
| Maximum normal stress (Rankine) | σ₁ = σ_ut | brittle materials |
| Maximum shear stress (Tresca) | σ₁ − σ₃ = σ_y | ductile, conservative |
| Distortion energy (von Mises) | √[(σ₁ − σ₂)² + (σ₂ − σ₃)² + (σ₃ − σ₁)²]/√2 = σ_y | ductile, most accurate |

In plane stress, von Mises becomes √(σ₁² − σ₁σ₂ + σ₂²) = σ_y. Factor of safety = σ_y/(equivalent stress).

### Worked examples

**Example 1.** σₓ = 80, σ_y = −40, τₓᵧ = 30 MPa. Centre 20, R = √(60² + 30²) = 67.08. **σ₁ = 87.1 MPa, σ₂ = −47.1 MPa, τ_max = 67.1 MPa**. tan 2θ_p = 60/120, θ_p = 13.3°.

**Example 2.** σ₁ = 200, σ₂ = −60 MPa, σ_y = 370 MPa. Tresca: σ₁ − σ₃ = 200 − (−60) = 260, FS = **1.42**. Von Mises: √(40 000 + 12 000 + 3600) = 235.8, FS = **1.57**.

---

## D.5 Shear force, bending moment, bending and shear stress

- Sign convention: sagging moment positive. **dM/dx = V** and **dV/dx = −w**. The bending moment is maximum where the shear force crosses zero.
- Under a point load the shear force jumps; under a UDL it varies linearly and the moment parabolically.

| Beam and load | Maximum bending moment | Where |
|---|---|---|
| Simply supported, central point load P | PL/4 | mid-span |
| Simply supported, point load P at a from one end (b = L − a) | Pab/L | under the load |
| Simply supported, UDL w | wL²/8 | mid-span |
| Cantilever, end load P | PL | fixed end |
| Cantilever, UDL w | wL²/2 | fixed end |

- **Bending (flexure) formula:** σ = My/I = M/Z. Rectangle: I = bh³/12, Z = bh²/6. Solid circle: I = πd⁴/64, Z = πd³/32.
- Bending stress is zero at the neutral axis and largest at the outer fibres.
- **Shear stress:** τ = VQ/(Ib). Maximum at the neutral axis: 1.5 × V/A for a rectangle, (4/3) × V/A for a solid circle.

### Worked examples

**Example 1.** A simply supported beam of span 6 m carries 10 kN/m. M_max = 10 × 36/8 = **45 kN·m**; reactions 30 kN each.

**Example 2.** The same beam is 150 mm wide and 300 mm deep: Z = 150 × 300²/6 = 2.25 × 10⁶ mm³, so **σ = 45 × 10⁶/2.25 × 10⁶ = 20 MPa**. Maximum shear stress 1.5 × 30 000/45 000 = **1.0 MPa**.

---

## D.6 Deflection of beams and energy methods

- **Elastic curve:** EI d²y/dx² = M(x). Integrate twice and apply the support conditions (double integration). Macaulay's method handles discontinuous loads.

| Beam and load | Maximum deflection | Maximum slope |
|---|---|---|
| Cantilever, end load P | PL³/(3EI) | PL²/(2EI) |
| Cantilever, UDL w | wL⁴/(8EI) | wL³/(6EI) |
| Simply supported, central load P | PL³/(48EI) | PL²/(16EI) |
| Simply supported, UDL w | 5wL⁴/(384EI) | wL³/(24EI) |

- Scaling: deflection ∝ L³ (point load) or L⁴ (UDL), and ∝ 1/I. Doubling the depth of a rectangular section cuts deflection by 8.
- **Strain energy:** axial U = P²L/(2AE); bending U = ∫M²/(2EI) dx; torsion U = T²L/(2GJ).
- **Castigliano's theorem:** the deflection at a load P in its direction is ∂U/∂P. Apply a fictitious load where there is none, then set it to zero.
- **Maxwell's reciprocal theorem:** the deflection at A due to a unit load at B equals the deflection at B due to a unit load at A.

### Worked examples

**Example 1.** A cantilever, L = 2 m, EI = 200 GPa × 8 × 10⁷ mm⁴, carries 10 kN at its end. δ = 10 000 × 2000³/(3 × 200 000 × 8 × 10⁷) = **1.67 mm**.

**Example 2.** Strain energy in a 1 m steel rod, 25 mm diameter, carrying 50 kN: U = 50 000² × 1000/(2 × 490.9 × 200 000) = 12 732 N·mm = **12.7 J**.

---

## D.7 Torsion of shafts

- **Torsion formula:** T/J = τ/r = Gθ/L.
- Solid shaft: J = πd⁴/32, τ_max = 16T/(πd³). Hollow shaft: J = π(D⁴ − d⁴)/32, τ_max = 16TD/[π(D⁴ − d⁴)].
- Angle of twist θ = TL/(GJ) in radians.
- **Power:** P = 2πNT/60 (N in rpm, T in N·m, P in W).
- Shafts in series carry the same torque (twists add); shafts in parallel share torque with equal twist.
- For the same weight and material, a **hollow shaft is stronger and stiffer** than a solid one, because material far from the centre contributes more to J.

### Worked examples

**Example 1.** A 50 mm solid shaft carries 2 kN·m: τ_max = 16 × 2 × 10⁶/(π × 125 000) = **81.5 MPa**.

**Example 2.** A shaft carries 200 N·m at 1500 rpm: P = 2π × 1500 × 200/60 = **31.4 kW**.

---

## D.8 Buckling of columns

- **Euler's formula** for long, slender columns: P_cr = π²EI/L_e², using the **minimum** moment of inertia.

| End conditions | Effective length L_e | P_cr relative to pinned–pinned |
|---|---|---|
| Both ends pinned | L | 1 |
| One end fixed, other free | 2L | 1/4 |
| Both ends fixed | L/2 | 4 |
| One end fixed, other pinned | L/√2 ≈ 0.7L | 2 |

- **Slenderness ratio** λ = L_e/r, with radius of gyration r = √(I/A). Euler applies above the limiting slenderness; short columns fail by crushing. Rankine's formula combines both.
- Critical stress σ_cr = π²E/λ².

### Worked example

A pinned–pinned steel column, 2 m long, 40 mm diameter, E = 200 GPa. I = π × 40⁴/64 = 125 664 mm⁴. P_cr = π² × 200 000 × 125 664/2000² = **62.0 kN**. Fixed at both ends it would carry 4 × 62.0 = 248 kN.

---

## D.9 Free vibrations

- Single degree of freedom: m ẍ + c ẋ + kx = 0.
- **Natural frequency:** ωₙ = √(k/m), fₙ = ωₙ/(2π). With static deflection δ_st: ωₙ = √(g/δ_st).
- Springs in **parallel**: k = k₁ + k₂. In **series**: 1/k = 1/k₁ + 1/k₂.
- **Damping ratio** ζ = c/c_c, with critical damping c_c = 2√(km) = 2mωₙ. Underdamped ζ < 1 (oscillates), critically damped ζ = 1 (fastest return without oscillation), overdamped ζ > 1.
- Damped natural frequency ω_d = ωₙ√(1 − ζ²).
- **Logarithmic decrement** δ = ln(xₙ/xₙ₊₁) = 2πζ/√(1 − ζ²); after n cycles the amplitude ratio is e^(nδ).
- Torsional vibration: ωₙ = √(k_t/I), with k_t = GJ/L.

### Worked examples

**Example 1.** m = 10 kg, k = 4000 N/m: ωₙ = 20 rad/s, **fₙ = 3.18 Hz**.

**Example 2.** With c = 80 N·s/m: ζ = 80/(2√40 000) = **0.2**; δ = 2π × 0.2/√0.96 = **1.28**; ω_d = 20√0.96 = 19.6 rad/s.

---

## D.10 Practice questions

1. A block rests on an incline with μ = 0.3. At what angle does it start to slide?
2. A cantilever of length 3 m carries a UDL of 4 kN/m. Find the maximum bending moment.
3. A rectangular beam 100 mm × 200 mm carries M = 10 kN·m. Find the maximum bending stress.
4. For pure shear τ = 50 MPa, what are the principal stresses?
5. A solid shaft of 40 mm diameter transmits 10 kW at 600 rpm. Find the maximum shear stress.
6. If the length of a simply supported beam under a UDL is doubled, by what factor does its maximum deflection change?
7. Two springs of 1000 N/m each are in series and carry 4 kg. Find the natural frequency.
8. E = 210 GPa and G = 80 GPa. Find ν.

### Answers

1. **16.7°.** tan⁻¹ 0.3.
2. **18 kN·m.** wL²/2.
3. **15 MPa.** Z = 100 × 200²/6 = 6.67 × 10⁵ mm³.
4. **+50 and −50 MPa**, on planes at 45°.
5. **12.7 MPa.** T = 60 × 10 000/(2π × 600) = 159.2 N·m = 159 200 N·mm; 16T/(πd³) = 16 × 159 200/(π × 64 000) = 12.7 MPa.
6. **16 times.** Deflection ∝ L⁴.
7. **1.78 Hz.** k = 500 N/m, ωₙ = √125 = 11.18 rad/s.
8. **0.3125.** E/(2G) − 1.
