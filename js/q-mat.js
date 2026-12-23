/* XE-C Materials Science templates */
(function (root) {
  const G = typeof module !== 'undefined' ? require('./gen.js') : root.Gen;
  const { def, N, X, MS, NT, ri, R, pick, shuf, num, gcd } = G;
  const NA = 6.022e23, kB = 8.617e-5, Rg = 8.314, e0 = 1.602e-19;

  /* ---------- Crystal structure ---------- */
  const CS = { SC: { n: 1, cn: 6, apf: Math.PI / 6, a: 'a = 2R' }, BCC: { n: 2, cn: 8, apf: Math.sqrt(3) * Math.PI / 8, a: 'a = 4R/√3' }, FCC: { n: 4, cn: 12, apf: Math.PI / (3 * Math.sqrt(2)), a: 'a = 2√2 R' } };
  const MET = [['copper', 'FCC', .3615, 63.55], ['aluminium', 'FCC', .4049, 26.98], ['nickel', 'FCC', .3524, 58.69], ['iron (α)', 'BCC', .2866, 55.85], ['tungsten', 'BCC', .3165, 183.84], ['chromium', 'BCC', .2884, 52.00], ['molybdenum', 'BCC', .3147, 95.95], ['silver', 'FCC', .4086, 107.87]];
  def('c-struct', 'xc-cell', 1, () => {
    const s = pick(['SC', 'BCC', 'FCC']), v = ri(0, 2), c = CS[s], val = [c.n, c.cn, c.apf][v];
    return NT(`What is the ${['number of atoms per unit cell', 'coordination number', 'atomic packing factor'][v]} of the ${s === 'SC' ? 'simple cubic' : s === 'BCC' ? 'body-centred cubic' : 'face-centred cubic'} structure?`, val, v === 0 ? `${['8 corners × 1/8 = 1', '8 × 1/8 + 1 body centre = 2', '8 × 1/8 + 6 faces × 1/2 = 4'][['SC', 'BCC', 'FCC'].indexOf(s)]}: <b>${c.n}</b>.` : v === 1 ? `Each atom touches <b>${c.cn}</b> nearest neighbours in ${s}.` : `APF = (atoms × (4/3)πR³)/a³ with ${c.a}: <b>${num(c.apf, 3)}</b>. (SC 0.52, BCC 0.68, FCC and HCP 0.74.)`, { dp: v === 2 ? 3 : 0, tol: v === 2 ? .002 : 0 });
  });
  def('c-struct', 'xc-density', 2, () => {
    const [m, s, a, A] = pick(MET), n = CS[s].n, rho = n * A / ((a * 1e-7) ** 3 * NA);
    return NT(`${m[0].toUpperCase() + m.slice(1)} has the ${s} structure with lattice parameter ${a} nm and atomic mass ${A} g/mol. What is its theoretical density in g/cm³? (N<sub>A</sub> = 6.022 × 10²³ mol⁻¹)`, rho, `ρ = nA/(a³N<sub>A</sub>) with n = ${n} atoms per cell and a = ${a} × 10⁻⁷ cm: ρ = ${n} × ${A}/((${a} × 10⁻⁷)³ × 6.022 × 10²³) = <b>${num(rho, 2)}</b> g/cm³.`, { dp: 2, rel: .01 });
  });
  const reflections = s => { const out = []; for (let h = 0; h <= 3; h++) for (let k = 0; k <= h; k++) for (let l = 0; l <= k; l++) { if (!h) continue; const ok = s === 'BCC' ? (h + k + l) % 2 === 0 : s === 'FCC' ? (h % 2 === k % 2 && k % 2 === l % 2) : true; if (ok) out.push([h, k, l]); } return out.sort((x, y) => (x[0] ** 2 + x[1] ** 2 + x[2] ** 2) - (y[0] ** 2 + y[1] ** 2 + y[2] ** 2)); };
  def('c-struct', 'xc-bragg', 2, () => {
    const s = pick(['BCC', 'FCC']), [m, , a] = pick(MET.filter(x => x[1] === s)), lam = pick([.1542, .0711, .1790]), ref = reflections(s), j = ri(0, 1), [h, k, l] = ref[j], d = a / Math.sqrt(h * h + k * k + l * l), th = Math.asin(lam / (2 * d)) * 180 / Math.PI;
    return NT(`X-rays of wavelength ${lam} nm are diffracted by ${m} (${s}, a = ${a} nm). What is the diffraction angle 2θ (in degrees) of the ${j ? 'second' : 'first'} peak (first-order reflection)?`, 2 * th, `In ${s} the allowed reflections have ${s === 'BCC' ? 'h + k + l even' : 'h, k, l all odd or all even'}: ${ref.slice(0, 3).map(r => '(' + r.join('') + ')').join(', ')}, … Peak ${j + 1} is (${h}${k}${l}): d = a/√(h² + k² + l²) = ${a}/√${h * h + k * k + l * l} = ${num(d, 4)} nm. Bragg: sin θ = λ/(2d) = ${num(lam / (2 * d), 4)}, θ = ${num(th, 3)}°, 2θ = <b>${num(2 * th, 2)}°</b>.`, { dp: 2, tol: .05 });
  });
  def('c-struct', 'xc-miller', 1, () => {
    let ic, hkl, r, w; const fmt = v => '(' + v.map(x => x < 0 ? `${-x}̄` : x).join(' ') + ')';
    do {
      do ic = Array.from({ length: 3 }, () => pick(['∞', 1, 2, 3, '1/2', '1/3', -1, -2])); while (ic.every(x => x === '∞'));
      const rec = ic.map(x => x === '∞' ? [0, 1] : typeof x === 'string' ? [+x.split('/')[1], 1] : [Math.sign(x), Math.abs(x)]), L = rec.reduce((m, [, q]) => m * q / gcd(m, q), 1);
      hkl = rec.map(([p, q]) => p * L / q); const g = hkl.reduce((m, x) => gcd(m, x), 0) || 1; hkl = hkl.map(x => x / g); r = fmt(hkl);
      const direct = ic.map(x => x === '∞' ? 0 : typeof x === 'string' ? 1 : x);
      w = [...new Set([fmt(direct), fmt(hkl.map(x => -x)), fmt(hkl.slice().reverse()), fmt([hkl[1], hkl[0], hkl[2]]), fmt(hkl.map(x => x || 1)), '(1 1 1)'].filter(x => x !== r && x !== '(0 0 0)'))];
    } while (w.length < 3);
    const rs = ic.map(x => x === '∞' ? '0' : typeof x === 'string' ? x.split('/')[1] : x < 0 ? `−1/${-x}` : `1/${x}`).map(x => x === '1/1' ? '1' : x);
    return X(`A plane makes intercepts ${ic.map(x => typeof x === 'number' && x < 0 ? '−' + -x : x).join(', ')} on the x, y and z axes (in units of the lattice parameters). What are its Miller indices? (A bar over a number means negative.)`, r, w, `Take reciprocals of the intercepts (∞ → 0): ${rs.join(', ')}. Clear fractions and reduce to the smallest integers: <b>${r}</b>. Using the intercepts directly, without reciprocals, is the usual mistake.`);
  });

  /* ---------- Defects, diffusion ---------- */
  def('c-defect', 'xc-vac', 2, () => {
    const Q = pick([.7, .8, .9, 1, 1.1]), T1 = pick([600, 700, 800]), T2 = T1 + pick([200, 300, 400]), f = Math.exp(Q / kB * (1 / T1 - 1 / T2));
    return NT(`The energy for vacancy formation in a metal is ${Q} eV. By what factor does the equilibrium vacancy fraction increase when the temperature rises from ${T1} K to ${T2} K? (k = 8.617 × 10⁻⁵ eV/K)`, f, `n<sub>v</sub>/N = exp(−Q<sub>v</sub>/kT). Ratio = exp[(Q<sub>v</sub>/k)(1/${T1} − 1/${T2})] = exp(${num(Q / kB * (1 / T1 - 1 / T2), 4)}) = <b>${num(f, 1)}</b>.`, { dp: 1, rel: .01 });
  });
  def('c-defect', 'xc-hp', 2, () => {
    const s0 = ri(5, 15) * 10, k = ri(5, 15), [d1, d2, d3] = shuf([.01, .04, .09, .16, .0025, .0016, .0049, .0144, .0036, .0064, .0225]).slice(0, 3), f = d => s0 + k / Math.sqrt(d), y1 = f(d1), y2 = f(d2), y3 = f(d3);
    return NT(`A steel has yield strength ${num(y1, 1)} MPa at an average grain size of ${d1} mm and ${num(y2, 1)} MPa at ${d2} mm. Using the Hall–Petch relation, what is its yield strength (MPa) at a grain size of ${d3} mm?`, y3, `σ<sub>y</sub> = σ₀ + k d<sup>−1/2</sup>. From the two points: k = (${num(y2, 1)} − ${num(y1, 1)})/(${num(1 / Math.sqrt(d2), 3)} − ${num(1 / Math.sqrt(d1), 3)}) = ${k} MPa·mm<sup>1/2</sup>, σ₀ = ${s0} MPa. At ${d3} mm: ${s0} + ${k}/√${d3} = <b>${num(y3, 1)}</b> MPa. Finer grains give a stronger metal.`, { dp: 1, rel: .005 });
  });
  def('c-defect', 'xc-diffT', 2, () => {
    const Q = pick([120, 140, 150, 180, 250]), T1 = pick([900, 1000, 1100]), T2 = T1 + pick([50, 100, 150]), D0 = pick([1e-5, 2e-5, 5e-5]), r = Math.exp(Q * 1000 / Rg * (1 / T1 - 1 / T2)), t1 = ri(2, 10);
    return NT(`For carbon diffusing in a steel, Q = ${Q} kJ/mol. A carburising treatment gives a certain case depth in ${t1} h at ${T1} K. How many hours give the same depth at ${T2} K? (R = 8.314 J/mol·K)`, t1 / r, `The depth depends on Dt, so t₂ = t₁D₁/D₂. D = D₀exp(−Q/RT), so D₂/D₁ = exp[(Q/R)(1/${T1} − 1/${T2})] = ${num(r, 4)}. t₂ = ${t1}/${num(r, 4)} = <b>${num(t1 / r, 2)}</b> h. (D₀ cancels.)`, { dp: 2, rel: .01 });
  });
  def('c-defect', 'xc-fick', 1, () => {
    const D = ri(1, 9), c1 = ri(2, 12), c2 = ri(0, c1 - 1), dx = pick([1, 2, 5, 10]), J = D * (c1 - c2) / dx;
    return NT(`Hydrogen diffuses through a palladium sheet ${dx} mm thick, with D = ${D} × 10⁻⁸ m²/s. The concentrations on the two faces are ${c1} and ${c2} kg/m³. What is the steady-state flux, in units of 10⁻⁵ kg/(m²·s)?`, J, `Fick's first law: J = D(ΔC/Δx) = ${D} × 10⁻⁸ × ${c1 - c2}/(${dx} × 10⁻³) = ${num(J, 3)} × 10⁻⁵ kg/(m²·s). Answer: <b>${num(J, 3)}</b>.`, { dp: Number.isInteger(J) ? 0 : 3, tol: Number.isInteger(J) ? 0 : .002 });
  });

  /* ---------- Phase diagrams ---------- */
  def('c-phase', 'xc-lever', 2, () => {
    const v = R() < .5;
    if (v) { const C0 = pick([.2, .3, .4, .5, .6]), pro = (0.76 - C0) / (0.76 - 0.022); return NT(`A plain-carbon steel with ${C0} wt% C is slowly cooled to just below 727 °C. Using the Fe–Fe₃C diagram (eutectoid 0.76 wt% C, ferrite 0.022 wt% C), what mass fraction of the steel is proeutectoid ferrite?`, pro, `Just above 727 °C the steel is ferrite (0.022) + austenite (0.76). Lever rule: W<sub>α</sub> = (0.76 − ${C0})/(0.76 − 0.022) = <b>${num(pro, 3)}</b>. The remaining austenite becomes pearlite.`, { dp: 3, tol: .003 }); }
    const CL = ri(20, 40), Ca = CL + ri(10, 30), C0 = ri(CL + 2, Ca - 2), WL = (Ca - C0) / (Ca - CL);
    return NT(`An alloy with ${C0} wt% B is held in the α + L region of a binary isomorphous system. The tie line meets the liquidus at ${CL} wt% B and the solidus at ${Ca} wt% B. What is the mass fraction of liquid?`, WL, `Lever rule: W<sub>L</sub> = (C<sub>α</sub> − C₀)/(C<sub>α</sub> − C<sub>L</sub>) = (${Ca} − ${C0})/(${Ca} − ${CL}) = <b>${num(WL, 3)}</b>. Use the opposite arm of the lever for each phase.`, { dp: 3, tol: .003 });
  });
  def('c-phase', 'xc-gibbs', 1, () => {
    const c = ri(1, 3), p = ri(1, c + 1), fixed = R() < .7, f = c - p + (fixed ? 1 : 2);
    if (f < 0) return NT(`At the eutectic point of a binary system at constant pressure, how many degrees of freedom are there?`, 0, `Gibbs phase rule at constant pressure: F = C − P + 1 = 2 − 3 + 1 = <b>0</b>. The eutectic is invariant: temperature and all compositions are fixed.`);
    return NT(`A system with ${c} component${c > 1 ? 's' : ''} has ${p} phase${p > 1 ? 's' : ''} in equilibrium${fixed ? ' at constant pressure' : ''}. How many degrees of freedom does it have?`, f, `Gibbs phase rule: F = C − P + ${fixed ? '1 (pressure fixed)' : '2'} = ${c} − ${p} + ${fixed ? 1 : 2} = <b>${f}</b>.`);
  });

  /* ---------- Mechanical properties ---------- */
  def('c-mech', 'xc-tensile', 1, () => {
    const d = pick([8, 10, 12.5, 15, 20]), F = ri(5, 30) * 1000, L0 = pick([50, 100, 200]), E0 = pick([70, 110, 200, 210]), A = Math.PI * d * d / 4, s = F / A, dL = Math.round(s / (E0 * 1000) * L0 * 1000) / 1000, e = dL / L0, E = s / e / 1000, v = ri(0, 2), val = [s, e * 1000, E][v];
    return NT(`A rod of diameter ${d} mm and gauge length ${L0} mm carries ${num(F / 1000)} kN elastically and stretches ${dL} mm. What is ${['the engineering stress (MPa)', 'the engineering strain (in units of 10⁻³)', "Young's modulus (GPa)"][v]}?`, val, `A = πd²/4 = ${num(A, 2)} mm². σ = F/A = ${num(s, 2)} MPa. ε = ΔL/L₀ = ${num(e * 1000, 4)} × 10⁻³. E = σ/ε = ${num(E, 1)} GPa. Answer: <b>${num(val, 2)}</b>.`, { dp: 2, rel: .005 });
  });
  def('c-mech', 'xc-true', 2, () => {
    const s = ri(30, 60) * 10, e = pick([.05, .1, .15, .2, .25, .3]), v = R() < .5, val = v ? s * (1 + e) : Math.log(1 + e);
    return NT(`At a point before necking, the engineering stress is ${s} MPa and the engineering strain is ${e}. What is the true ${v ? 'stress (MPa)' : 'strain'}?`, val, v ? `Volume is constant, so σ<sub>T</sub> = σ(1 + ε) = ${s} × ${1 + e} = <b>${num(val, 1)}</b> MPa.` : `ε<sub>T</sub> = ln(1 + ε) = ln(${1 + e}) = <b>${num(val, 4)}</b>.`, { dp: v ? 1 : 4, tol: v ? .1 : .0005 });
  });
  def('c-mech', 'xc-kic', 2, () => {
    const K = ri(20, 80), Y = pick([1, 1.12, 1.2]), a = pick([.5, 1, 2, 3, 4]), edge = R() < .5, aa = edge ? a : a / 2, sc = K / (Y * Math.sqrt(Math.PI * aa / 1000));
    return NT(`A plate has fracture toughness K<sub>IC</sub> = ${K} MPa√m and geometry factor Y = ${Y}. It contains ${edge ? `an edge crack ${a} mm deep` : `an internal crack ${a} mm long`}. What stress (MPa) causes fracture?`, sc, `σ<sub>c</sub> = K<sub>IC</sub>/(Y√(πa)). ${edge ? `For an edge crack a = ${a} mm` : `For an internal crack a is half the length, ${aa} mm`} = ${aa / 1000} m. σ<sub>c</sub> = ${K}/(${Y} × √(π × ${aa / 1000})) = <b>${num(sc, 1)}</b> MPa.`, { dp: 1, rel: .005 });
  });
  def('c-mech', 'xc-elastic', 1, () => {
    const E = ri(60, 210), nu = pick([.25, .3, .33, .35]), v = R() < .5, G0 = E / (2 * (1 + nu));
    return v ? NT(`A metal has E = ${E} GPa and Poisson's ratio ${nu}. What is its shear modulus G (GPa)?`, G0, `For an isotropic material E = 2G(1 + ν), so G = ${E}/(2 × ${1 + nu}) = <b>${num(G0, 2)}</b> GPa.`, { dp: 2, rel: .005 }) : NT(`A metal has E = ${E} GPa and G = ${num(G0, 2)} GPa. What is its Poisson's ratio?`, nu, `ν = E/(2G) − 1 = ${E}/(2 × ${num(G0, 2)}) − 1 = <b>${nu}</b>.`, { dp: 2, tol: .01 });
  });

  /* ---------- Electrical, magnetic, thermal, optical ---------- */
  def('c-elec', 'xc-cond', 1, () => {
    const n = pick([1, 2, 5]), ex = pick([15, 16, 17]), mu = pick([1350, 1400, 450, 480, 3900, 8500]), s = n * 10 ** ex * e0 * mu, v = R() < .5;
    return NT(`A semiconductor is doped to ${n} × 10<sup>${ex}</sup> carriers/cm³ with mobility ${mu} cm²/(V·s). Ignoring the other carrier type, what is its ${v ? 'conductivity in (Ω·cm)⁻¹' : 'resistivity in Ω·cm'}?`, v ? s : 1 / s, `σ = nqμ = ${n} × 10<sup>${ex}</sup> × 1.602 × 10⁻¹⁹ × ${mu} = ${num(s, 4)} (Ω·cm)⁻¹. ${v ? '' : `ρ = 1/σ = ${num(1 / s, 4)} Ω·cm. `}Answer: <b>${num(v ? s : 1 / s, 4)}</b>.`, { dp: 4, rel: .005 });
  });
  def('c-elec', 'xc-gap', 1, () => {
    const v = R() < .5, Eg = pick([1.12, 1.42, 0.66, 2.26, 3.4]), lam = pick([450, 550, 650, 850, 1300]), val = v ? 1240 / Eg : 1240 / lam;
    return NT(v ? `What is the longest wavelength of light (in nm) that a semiconductor with band gap ${Eg} eV can absorb to create electron–hole pairs? (hc = 1240 eV·nm)` : `What is the energy (in eV) of a photon of wavelength ${lam} nm? (hc = 1240 eV·nm)`, val, v ? `λ<sub>max</sub> = hc/E<sub>g</sub> = 1240/${Eg} = <b>${num(val, 1)}</b> nm. Longer wavelengths carry less energy than the gap.` : `E = hc/λ = 1240/${lam} = <b>${num(val, 3)}</b> eV.`, { dp: v ? 1 : 3, rel: .003 });
  });
  def('c-elec', 'xc-intr', 2, () => {
    const Eg = pick([1.12, .66, 1.42]), T1 = 300, T2 = pick([350, 400, 450]), r = (T2 / T1) ** 1.5 * Math.exp(Eg / (2 * kB) * (1 / T1 - 1 / T2));
    return NT(`The intrinsic carrier concentration varies as n<sub>i</sub> ∝ T<sup>3/2</sup> exp(−E<sub>g</sub>/2kT). For a semiconductor with E<sub>g</sub> = ${Eg} eV (taken as constant), by what factor does n<sub>i</sub> increase from ${T1} K to ${T2} K? (k = 8.617 × 10⁻⁵ eV/K)`, r, `Ratio = (${T2}/${T1})<sup>3/2</sup> × exp[(E<sub>g</sub>/2k)(1/${T1} − 1/${T2})] = ${num((T2 / T1) ** 1.5, 4)} × exp(${num(Eg / (2 * kB) * (1 / T1 - 1 / T2), 4)}) = <b>${num(r, 1)}</b>.`, { dp: 1, rel: .01 });
  });
  def('c-elec', 'xc-thermal', 1, () => {
    const E = ri(70, 210), al = pick([11, 12, 17, 23]), dT = pick([20, 40, 50, 80, 100]), s = E * 1000 * al * 1e-6 * dT;
    return NT(`A bar with E = ${E} GPa and thermal expansion coefficient ${al} × 10⁻⁶ /K is held between rigid walls and heated by ${dT} K. What compressive stress (MPa) develops?`, s, `The bar wants to expand by αΔT but cannot, so σ = EαΔT = ${E} × 10³ MPa × ${al} × 10⁻⁶ × ${dT} = <b>${num(s, 1)}</b> MPa. It does not depend on length or area.`, { dp: 1, rel: .003 });
  });

  /* ---------- Material types, processing, degradation ---------- */
  const POLY = [['polyethylene', 28.05], ['polypropylene', 42.08], ['PVC', 62.50], ['polystyrene', 104.14], ['PTFE', 100.02], ['PMMA', 100.12]];
  def('c-types', 'xc-dp', 1, () => {
    const [p, m] = pick(POLY), n = ri(5, 60) * 100, M = n * m;
    return NT(`A ${p} sample has number-average molecular weight ${num(M, 0)} g/mol. The repeat unit has a mass of ${m} g/mol. What is the degree of polymerisation?`, n, `n = M<sub>n</sub>/m = ${num(M, 0)}/${m} = <b>${n}</b>.`);
  });
  def('c-types', 'xc-rom', 2, () => {
    const Ef = pick([70, 230, 400, 72]), Em = pick([2.4, 3, 3.5, 70]), Vf = pick([.3, .4, .5, .6]), iso = R() < .5, E = iso ? Vf * Ef + (1 - Vf) * Em : 1 / (Vf / Ef + (1 - Vf) / Em);
    return NT(`A continuous, aligned fibre composite has ${Vf * 100}% fibres by volume (E<sub>f</sub> = ${Ef} GPa) in a matrix with E<sub>m</sub> = ${Em} GPa. What is its elastic modulus (GPa) ${iso ? 'parallel to' : 'perpendicular to'} the fibres?`, E, iso ? `Loading along the fibres gives equal strain (iso-strain): E = V<sub>f</sub>E<sub>f</sub> + V<sub>m</sub>E<sub>m</sub> = ${Vf}(${Ef}) + ${num(1 - Vf, 1)}(${Em}) = <b>${num(E, 2)}</b> GPa.` : `Transverse loading gives equal stress (iso-stress): 1/E = V<sub>f</sub>/E<sub>f</sub> + V<sub>m</sub>/E<sub>m</sub> = ${Vf}/${Ef} + ${num(1 - Vf, 1)}/${Em}, so E = <b>${num(E, 2)}</b> GPa. The soft matrix dominates.`, { dp: 2, rel: .005 });
  });
  def('c-types', 'xc-corr', 2, () => {
    const [m, A, n] = pick([['iron', 55.85, 2], ['zinc', 65.38, 2], ['copper', 63.55, 2], ['aluminium', 26.98, 3], ['nickel', 58.69, 2]]), I = pick([.5, 1, 2, 5]), h = pick([1, 5, 10, 24]), w = I * h * 3600 * A / (n * 96485);
    return NT(`A current of ${I} A flows from a ${m} anode (valence ${n}, atomic mass ${A} g/mol) for ${h} h. How many grams of ${m} corrode? (F = 96485 C/mol)`, w, `Faraday's law: m = ItA/(nF) = ${I} × ${h * 3600} × ${A}/(${n} × 96485) = <b>${num(w, 3)}</b> g.`, { dp: 3, rel: .005 });
  });

  /* ---------- Quantum mechanics ---------- */
  def('c-qm', 'xc-box', 2, () => {
    const L = pick([.2, .5, 1, 2]), n1 = ri(1, 2), n2 = n1 + ri(1, 2), E1 = 0.376 / (L * L), dE = (n2 * n2 - n1 * n1) * E1;
    return NT(`An electron is confined in a one-dimensional infinite potential well of width ${L} nm. What is the energy difference (in eV) between levels n = ${n1} and n = ${n2}? (Ground state energy E₁ = h²/(8mL²) = 0.376/L² eV with L in nm)`, dE, `Eₙ = n²E₁ with E₁ = 0.376/${L}² = ${num(E1, 4)} eV. ΔE = (${n2 * n2} − ${n1 * n1}) × ${num(E1, 4)} = <b>${num(dE, 3)}</b> eV.`, { dp: 3, rel: .003 });
  });
  def('c-qm', 'xc-debroglie', 1, () => {
    const V = pick([25, 50, 100, 150, 400, 1000, 10000]), lam = 1.226 / Math.sqrt(V);
    return NT(`What is the de Broglie wavelength (in nm) of an electron accelerated from rest through ${num(V, 0)} V? (λ = h/√(2meV) = 1.226/√V nm)`, lam, `λ = 1.226/√${V} = <b>${num(lam, 4)}</b> nm. Higher voltage gives shorter wavelength, which is why electron microscopes resolve finer detail than light.`, { dp: 4, rel: .003 });
  });
})(typeof self !== 'undefined' ? self : this);
