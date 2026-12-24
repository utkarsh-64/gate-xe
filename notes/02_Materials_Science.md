# XE-C Materials Science

---

## C.1 Crystal structure and X-ray diffraction

**Cubic unit cells**

| Structure | Atoms per cell | Coordination number | a in terms of atomic radius R | Packing factor | Examples |
|---|---|---|---|---|---|
| Simple cubic (SC) | 1 | 6 | a = 2R | 0.52 | Po |
| Body-centred cubic (BCC) | 2 | 8 | a = 4R/√3 | 0.68 | α-Fe, Cr, Mo, W |
| Face-centred cubic (FCC) | 4 | 12 | a = 2√2 R | 0.74 | Cu, Al, Ni, Ag, γ-Fe |
| Hexagonal close-packed (HCP) | 6 | 12 | c/a ≈ 1.633 (ideal) | 0.74 | Mg, Zn, Ti |

- **Theoretical density:** ρ = nA/(a³N_A), with n atoms per cell, A the atomic mass and N_A = 6.022 × 10²³.
- FCC and HCP are the close-packed structures (stacking ABCABC and ABAB). FCC slips on {111}⟨110⟩, giving 12 slip systems, which is why FCC metals are ductile.

**Miller indices**
1. Write the intercepts on the x, y, z axes in units of a, b, c (∞ if the plane is parallel to an axis).
2. Take reciprocals, clear fractions and reduce to the smallest integers. A bar marks a negative index.
- Directions [uvw] are the components of the vector, reduced to integers. In cubic crystals the direction [hkl] is perpendicular to the plane (hkl).
- Interplanar spacing (cubic): d_hkl = a/√(h² + k² + l²).

**X-ray diffraction**
- **Bragg's law:** nλ = 2d sin θ. Diffractometers record 2θ.
- Reflections allowed by the structure factor: **SC** all (hkl); **BCC** h + k + l even: (110), (200), (211), …; **FCC** h, k, l all odd or all even: (111), (200), (220), …
- Larger d gives smaller θ, so the first peak comes from the most widely spaced allowed planes.

### Worked examples

**Example 1.** Density of copper (FCC, a = 0.3615 nm, A = 63.55 g/mol).
a³ = (0.3615 × 10⁻⁷ cm)³ = 4.724 × 10⁻²³ cm³. ρ = 4 × 63.55/(6.022 × 10²³ × 4.724 × 10⁻²³) = 254.2/28.45 = **8.93 g/cm³**.

**Example 2.** First XRD peak of aluminium (FCC, a = 0.4049 nm) with λ = 0.1542 nm.
First allowed plane (111): d = 0.4049/√3 = 0.2338 nm. sin θ = 0.1542/(2 × 0.2338) = 0.3298, θ = 19.26°, so **2θ ≈ 38.5°**.

**Example 3.** A plane cuts the axes at 1, 2 and ∞. Reciprocals 1, 1/2, 0; multiply by 2: **(2 1 0)**.

---

## C.2 Defects and diffusion

**Point defects**
- Vacancies: equilibrium fraction n_v/N = exp(−Q_v/kT), with k = 8.617 × 10⁻⁵ eV/K. It rises steeply with temperature.
- Interstitials and substitutional impurities. In ionic crystals: **Schottky** defect = a cation–anion vacancy pair (density falls); **Frenkel** defect = an ion moved to an interstitial site (density nearly unchanged).

**Line, planar and volume defects**
- **Dislocations** carry plastic deformation. Edge: Burgers vector b ⟂ dislocation line. Screw: b ∥ line. Mixed: in between.
- Grain boundaries, twin boundaries and stacking faults are planar defects; pores and inclusions are volume defects.
- **Strengthening:** grain refinement (Hall–Petch: σ_y = σ₀ + k d^(−1/2)), solid solution, strain hardening (cold work), precipitation hardening. Each one obstructs dislocation motion.

**Diffusion**
- Mechanisms: **vacancy** (substitutional atoms, needs a vacancy next door) and **interstitial** (small atoms such as C, N, H; much faster).
- **Fick's first law** (steady state): J = −D dC/dx.
- **Fick's second law:** ∂C/∂t = D ∂²C/∂x². For carburising, C(x, t) − C₀ ∝ erfc(x/(2√(Dt))), so a given concentration depth satisfies x ∝ √(Dt).
- **Temperature dependence:** D = D₀ exp(−Q/RT), R = 8.314 J/(mol·K). Always use kelvin.

### Worked examples

**Example 1.** Vacancy fraction at 1000 K with Q_v = 0.9 eV: exp(−0.9/(8.617 × 10⁻⁵ × 1000)) = exp(−10.44) ≈ **2.9 × 10⁻⁵**.

**Example 2.** Carbon in γ-iron: D₀ = 2.3 × 10⁻⁵ m²/s, Q = 148 kJ/mol. At 1173 K: Q/RT = 148000/(8.314 × 1173) = 15.18, so D = 2.3 × 10⁻⁵ × e^(−15.18) ≈ **5.9 × 10⁻¹² m²/s**.

**Example 3.** A case depth takes 10 h at a temperature where D = 1 × 10⁻¹¹ m²/s. At a temperature where D = 4 × 10⁻¹¹ m²/s, the same depth takes 10 × (1/4) = **2.5 h** (Dt constant).

---

## C.3 Phase diagrams

- **Gibbs phase rule:** F = C − P + 2. For condensed systems at fixed pressure, F = C − P + 1. A binary eutectic point (C = 2, P = 3) has F = 0: it is invariant.
- **Isomorphous systems** (Cu–Ni): complete solid solubility, a liquidus and a solidus, no eutectic.
- **Tie line and lever rule** in a two-phase field at composition C₀:
  W_L = (C_α − C₀)/(C_α − C_L) and W_α = (C₀ − C_L)/(C_α − C_L).
- **Invariant reactions:** eutectic L → α + β; eutectoid γ → α + β; peritectic L + α → β.

**Iron–carbon (Fe–Fe₃C) diagram**

| Point | Temperature | Composition | Reaction |
|---|---|---|---|
| Eutectoid | 727 °C | 0.76 wt% C | γ → α (0.022% C) + Fe₃C (6.7% C), giving pearlite |
| Eutectic | 1147 °C | 4.3 wt% C | L → γ + Fe₃C, giving ledeburite |
| Peritectic | 1493 °C | 0.17 wt% C | L + δ → γ |

- Hypoeutectoid steels (< 0.76% C) form proeutectoid ferrite then pearlite; hypereutectoid steels (> 0.76% C) form proeutectoid cementite then pearlite.
- Heat treatment: quenching austenite gives **martensite** (hard, brittle); tempering restores toughness; annealing softens.

### Worked examples

**Example 1.** Cu–Ni alloy with 35 wt% Ni at 1250 °C, where C_L = 31.5 and C_α = 42.5. W_L = (42.5 − 35)/(42.5 − 31.5) = **0.68**, so W_α = 0.32.

**Example 2.** Proeutectoid ferrite in a 0.4 wt% C steel just below 727 °C: (0.76 − 0.4)/(0.76 − 0.022) = **0.488**.

---

## C.4 Mechanical properties

- Engineering stress σ = F/A₀, strain ε = ΔL/L₀; Hooke's law σ = Eε in the elastic range.
- **True stress** σ_T = σ(1 + ε) and **true strain** ε_T = ln(1 + ε), valid up to necking.
- Elastic constants: E = 2G(1 + ν) = 3K(1 − 2ν).
- From the tensile curve: yield strength (0.2% offset), ultimate tensile strength, % elongation (ductility), modulus of resilience σ_y²/(2E), toughness (area under the whole curve).
- **Hardness:** Brinell, Vickers, Rockwell; roughly proportional to tensile strength for steels.
- **Fracture mechanics:** σ_c = K_IC/(Y√(πa)); a is the depth of a surface crack or half the length of an internal crack. Ductile fracture shows necking and dimples; brittle fracture is flat (cleavage).
- **Fatigue:** failure under cyclic stress below the yield strength; the S–N curve; steels show an endurance limit.
- **Creep:** time-dependent deformation above about 0.4 T_m; primary, secondary (steady state) and tertiary stages.
- **Ductile-to-brittle transition:** BCC steels become brittle at low temperature; FCC metals do not.

### Worked examples

**Example 1.** A 10 mm diameter rod carries 10 kN. A = 78.54 mm², so **σ = 127.3 MPa**.

**Example 2.** K_IC = 50 MPa√m, Y = 1, surface crack 2 mm deep. σ_c = 50/√(π × 0.002) = 50/0.0793 = **631 MPa**.

**Example 3.** Engineering stress 500 MPa at strain 0.2 gives true stress 500 × 1.2 = **600 MPa** and true strain ln 1.2 = **0.182**.

---

## C.5 Electrical, magnetic, thermal and optical properties

**Electrical**
- Conductivity σ = nqμ (sum over electrons and holes); resistivity ρ = 1/σ.
- Metals: resistivity rises with temperature (more lattice scattering) and with impurities (Matthiessen's rule).
- **Intrinsic semiconductors:** n = p = nᵢ ∝ T^(3/2) exp(−E_g/2kT); conductivity rises steeply with temperature.
- **Extrinsic:** group V donors (P, As) in Si give n-type; group III acceptors (B, Al) give p-type. Si: E_g = 1.12 eV; GaAs: 1.42 eV; Ge: 0.66 eV.
- Dielectrics: polarisation (electronic, ionic, orientational); dielectric constant κ = ε/ε₀. Piezoelectrics convert stress to voltage.

**Magnetic**
- Diamagnetic: small negative susceptibility. Paramagnetic: small positive. Ferromagnetic (Fe, Ni, Co): large, with domains and hysteresis, lost above the **Curie temperature**.
- Soft magnets (narrow loop, transformer cores) versus hard magnets (wide loop, permanent magnets).

**Thermal**
- Linear expansion ΔL = αLΔT. A fully constrained bar develops thermal stress σ = EαΔT.
- Thermal conductivity: metals conduct by electrons, ceramics by phonons. Thermal shock resistance is high for high strength, high conductivity and low α.

**Optical**
- Photon energy E = hc/λ = 1240/λ(nm) eV. A semiconductor absorbs photons with E ≥ E_g, so λ_max = 1240/E_g nm.
- Refraction n = c/v; metals are opaque and reflective; LEDs emit at roughly the band-gap energy.

### Worked examples

**Example 1.** Si doped with 10¹⁶ donors/cm³, μ_n = 1350 cm²/(V·s): σ = 10¹⁶ × 1.602 × 10⁻¹⁹ × 1350 = **2.16 (Ω·cm)⁻¹**, ρ = **0.46 Ω·cm**.

**Example 2.** Longest wavelength absorbed by Si: 1240/1.12 = **1107 nm** (near infrared).

**Example 3.** A steel bar (E = 200 GPa, α = 12 × 10⁻⁶/K) clamped between walls and heated by 50 K: σ = 200 000 × 12 × 10⁻⁶ × 50 = **120 MPa** compressive.

---

## C.6 Materials, processing and degradation

**Classes of materials**
- **Metals:** metallic bonding, ductile, conductive. Alloys: steels, cast irons, Al, Cu, Ti alloys.
- **Ceramics:** ionic/covalent bonding, hard, brittle, refractory, strong in compression and weak in tension.
- **Polymers:** long chains. Thermoplastics (PE, PP, PVC) soften on heating and can be remelted; thermosets (epoxy, phenolics) are cross-linked; elastomers are lightly cross-linked. Degree of polymerisation = M_n/(mass of repeat unit). Below the glass transition T_g an amorphous polymer is glassy; above it, rubbery.
- **Composites:** fibre-reinforced (glass, carbon, Kevlar), particle-reinforced, laminar.
  - Longitudinal (iso-strain): E = V_f E_f + V_m E_m.
  - Transverse (iso-stress): 1/E = V_f/E_f + V_m/E_m.

**Processing**
- Casting (sand, die, investment), forming (rolling, forging, extrusion, drawing), machining, joining (welding, brazing).
- **Powder processing and sintering:** atoms diffuse to the contacts between particles, densifying the compact below the melting point.
- Polymer processing: injection moulding, extrusion, blow moulding.

**Degradation**
- **Corrosion** is electrochemical. The anode (more active metal) dissolves; the cathode is protected. A small anode with a large cathode corrodes fastest.
- Forms: uniform, galvanic, pitting, crevice, intergranular, stress-corrosion cracking.
- **Faraday's law:** mass lost m = ItA/(nF), F = 96 485 C/mol.
- Protection: coatings, galvanising (zinc is sacrificial), cathodic protection, inhibitors, stainless steel (Cr₂O₃ passive film).
- Polymers degrade by UV, oxidation and swelling in solvents.

### Worked examples

**Example 1.** Polyethylene with M_n = 28 050 g/mol and repeat unit 28.05 g/mol has DP = **1000**.

**Example 2.** 40% glass fibre (72 GPa) in epoxy (3 GPa): longitudinal E = 0.4 × 72 + 0.6 × 3 = **30.6 GPa**; transverse 1/(0.4/72 + 0.6/3) = **4.87 GPa**.

**Example 3.** Iron (n = 2, A = 55.85) corroding at 1 A for 1 h loses 1 × 3600 × 55.85/(2 × 96 485) = **1.04 g**.

---

## C.7 Elements of quantum mechanics

- **Wave–particle duality:** de Broglie wavelength λ = h/p. For an electron accelerated through V volts, λ = h/√(2meV) = 1.226/√V nm.
- **Photoelectric effect:** electron kinetic energy = hν − φ (work function). It depends on frequency; the current depends on intensity.
- **Particle in a 1-D infinite well** of width L: Eₙ = n²h²/(8mL²); for an electron, E₁ = 0.376/L² eV with L in nm. Levels grow as n², and confinement raises the energy (quantum dots).
- **Uncertainty principle:** Δx Δp ≥ ħ/2.
- Electrons in solids occupy **bands**; the Fermi level separates filled and empty states at 0 K. Metals have a partly filled band; semiconductors and insulators have a gap.

### Worked examples

**Example 1.** Electron accelerated through 100 V: λ = 1.226/10 = **0.1226 nm**, comparable to atomic spacings, which is why electron diffraction works.

**Example 2.** Electron in a 1 nm well: E₁ = 0.376 eV, E₂ = 4E₁ = 1.504 eV, so the 1 → 2 transition needs **1.128 eV**.

---

## C.8 Practice questions

1. What is the packing factor of BCC, to two decimals?
2. Nickel is FCC with a = 0.3524 nm and A = 58.69 g/mol. Find its density.
3. Which is the first diffraction peak of a BCC metal: (100), (110) or (111)?
4. A binary system at constant pressure has two phases in equilibrium. How many degrees of freedom?
5. A steel has σ_y = 200 MPa at d = 0.04 mm and 300 MPa at d = 0.01 mm. Find σ_y at d = 0.0025 mm.
6. A p-type semiconductor has 10¹⁷ holes/cm³ with μ_p = 450 cm²/(V·s). Find its resistivity.
7. Which corrodes when steel is coupled with zinc in seawater?
8. What is the energy of a 500 nm photon?

### Answers

1. **0.68.** √3π/8.
2. **8.91 g/cm³.** 4 × 58.69/(6.022 × 10²³ × (0.3524 × 10⁻⁷)³).
3. **(110).** BCC needs h + k + l even.
4. **1.** F = 2 − 2 + 1.
5. **500 MPa.** d^(−1/2) = 5, 10, 20, so k = 100/5 = 20 and σ₀ = 100: 100 + 20 × 20.
6. **0.139 Ω·cm.** σ = 10¹⁷ × 1.602 × 10⁻¹⁹ × 450 = 7.21.
7. **Zinc.** It is more active and acts as a sacrificial anode.
8. **2.48 eV.** 1240/500.
