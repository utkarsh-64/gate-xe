/* XE-D Solid Mechanics templates */
(function (root) {
  const G = typeof module !== 'undefined' ? require('./gen.js') : root.Gen;
  const { def, N, X, MS, NT, ri, R, pick, shuf, num } = G;
  const g = 9.81, PI = Math.PI, deg = x => x * PI / 180;

  /* ---------- Statics ---------- */
  def('d-stat', 'xd-incline', 1, () => {
    const m = ri(5, 50), th = pick([20, 25, 30, 35, 40]), mu = pick([.1, .2, .25, .3]), v = ri(0, 2);
    const up = m * g * (Math.sin(deg(th)) + mu * Math.cos(deg(th))), hold = Math.max(0, m * g * (Math.sin(deg(th)) - mu * Math.cos(deg(th))));
    if (v === 2) return NT(`What is the minimum coefficient of static friction needed for a block to rest on a ${th}° incline without sliding?`, Math.tan(deg(th)), `On the point of slipping, F = μN with N = mg cos θ and F = mg sin θ, so μ = tan ${th}° = <b>${num(Math.tan(deg(th)), 3)}</b>. The mass does not matter.`, { dp: 3, tol: .002 });
    return NT(`A ${m} kg block sits on a ${th}° incline with coefficient of friction ${mu}. What ${v ? 'is the smallest force (N) parallel to the incline that keeps it from sliding down' : 'force (N) parallel to the incline is needed to push it up at constant speed'}? (g = 9.81 m/s²)`, v ? hold : up, v ? `Friction acts up the slope: F = mg(sin θ − μ cos θ) = ${m} × 9.81 × (${num(Math.sin(deg(th)), 4)} − ${mu} × ${num(Math.cos(deg(th)), 4)}) = <b>${num(hold, 2)}</b> N.` : `Friction acts down the slope: F = mg(sin θ + μ cos θ) = ${m} × 9.81 × (${num(Math.sin(deg(th)), 4)} + ${mu} × ${num(Math.cos(deg(th)), 4)}) = <b>${num(up, 2)}</b> N.`, { dp: 2, rel: .005 });
  });
  def('d-stat', 'xd-truss', 2, () => {
    const P = ri(2, 20) * 5, th = pick([30, 45, 60]), F = P / (2 * Math.sin(deg(th))), H = F * Math.cos(deg(th)), v = R() < .5;
    return NT(`A symmetric two-member truss (pin-jointed, each member at ${th}° to the horizontal) carries a vertical load of ${P} kN at its apex. The supports are pins at the same level. ${v ? 'What is the axial force (kN) in each inclined member?' : 'What is the horizontal reaction (kN) at each support?'}`, v ? F : H, `At the apex joint: 2F sin ${th}° = ${P}, so F = ${P}/(2 sin ${th}°) = ${num(F, 3)} kN (compression). ${v ? '' : `Each support resists the horizontal component F cos ${th}° = `}<b>${num(v ? F : H, 2)}</b> kN.`, { dp: 2, rel: .005 });
  });
  def('d-stat', 'xd-reac', 1, () => {
    const L = ri(4, 12), a = ri(1, L - 1), P = ri(2, 20) * 5, w = ri(2, 10), v = R() < .5, RA = v ? P * (L - a) / L : w * a * (L - a / 2) / L;
    return NT(v ? `A simply supported beam AB of span ${L} m carries a point load of ${P} kN at ${a} m from A. What is the reaction at A (kN)?` : `A simply supported beam AB of span ${L} m carries a uniformly distributed load of ${w} kN/m over the length ${a} m starting at A. What is the reaction at A (kN)?`, RA, v ? `Moments about B: R<sub>A</sub> × ${L} = ${P} × ${L - a}, so R<sub>A</sub> = <b>${num(RA, 3)}</b> kN.` : `The load ${w * a} kN acts at ${num(a / 2)} m from A, i.e. ${num(L - a / 2)} m from B. Moments about B: R<sub>A</sub> = ${w * a} × ${num(L - a / 2)}/${L} = <b>${num(RA, 3)}</b> kN.`, { dp: 3, rel: .003 });
  });

  /* ---------- Dynamics ---------- */
  def('d-dyn', 'xd-collide', 2, () => {
    const m1 = ri(1, 6), m2 = ri(1, 6), u1 = ri(2, 10), u2 = ri(-6, 3), e = pick([0, .5, .6, .8, 1]), v1 = (m1 * u1 + m2 * u2 - m2 * e * (u1 - u2)) / (m1 + m2), v2 = (m1 * u1 + m2 * u2 + m1 * e * (u1 - u2)) / (m1 + m2), w = R() < .5;
    return NT(`A ${m1} kg ball moving at ${u1} m/s hits a ${m2} kg ball moving at ${u2} m/s along the same line (positive in the first ball's direction). The coefficient of restitution is ${e}. What is the velocity (m/s) of the ${w ? 'first' : 'second'} ball after impact?`, w ? v1 : v2, `Momentum: ${m1}v₁ + ${m2}v₂ = ${m1 * u1 + m2 * u2}. Restitution: v₂ − v₁ = ${e}(${u1} − (${u2})) = ${num(e * (u1 - u2), 3)}. Solving: v₁ = ${num(v1, 3)}, v₂ = ${num(v2, 3)}. Answer: <b>${num(w ? v1 : v2, 3)}</b> m/s.`, { dp: 3, tol: .002 });
  });
  def('d-dyn', 'xd-roll', 1, () => {
    const th = pick([15, 20, 30, 45]), b = pick([['solid cylinder', .5], ['hoop (thin ring)', 1], ['solid sphere', .4], ['hollow sphere', 2 / 3]]), a = g * Math.sin(deg(th)) / (1 + b[1]);
    return NT(`A ${b[0]} rolls without slipping down a ${th}° incline. What is its linear acceleration (m/s²)? (g = 9.81 m/s²)`, a, `a = g sin θ/(1 + k²/r²) with k²/r² = ${num(b[1], 3)} for a ${b[0]}: 9.81 × ${num(Math.sin(deg(th)), 4)}/${num(1 + b[1], 3)} = <b>${num(a, 3)}</b> m/s². Mass and radius cancel.`, { dp: 3, rel: .003 });
  });
  def('d-dyn', 'xd-spring', 2, () => {
    const m = pick([1, 2, 5, 10]), h = pick([.1, .2, .5, 1]), k = pick([1000, 2000, 5000, 10000]), W = m * g, x = (W + Math.sqrt(W * W + 2 * k * W * h)) / k;
    return NT(`A ${m} kg mass is dropped from rest ${h} m above the top of a vertical spring of stiffness ${k} N/m. What is the maximum compression of the spring (in mm)? (g = 9.81 m/s²)`, x * 1000, `Energy: mg(h + x) = ½kx². So ${k / 2}x² − ${num(W, 2)}x − ${num(W * h, 3)} = 0. The positive root is x = ${num(x, 5)} m = <b>${num(x * 1000, 2)}</b> mm.`, { dp: 2, rel: .003 });
  });
  def('d-dyn', 'xd-flywheel', 1, () => {
    const m = ri(5, 50), r = pick([.2, .3, .5]), T = ri(5, 40), t = ri(2, 10), I = .5 * m * r * r, al = T / I, v = R() < .5;
    return NT(`A solid disc of mass ${m} kg and radius ${r} m starts from rest under a constant torque of ${T} N·m. What is ${v ? `its angular velocity (rad/s) after ${t} s` : 'its angular acceleration (rad/s²)'}?`, v ? al * t : al, `I = ½mr² = ${num(I, 4)} kg·m². α = T/I = ${num(al, 4)} rad/s². ${v ? `ω = αt = ` : ''}<b>${num(v ? al * t : al, 3)}</b>.`, { dp: 3, rel: .003 });
  });

  /* ---------- Stress and strain ---------- */
  def('d-stress', 'xd-axial', 1, () => {
    const P = ri(10, 100), L = pick([500, 1000, 1500, 2000]), d = pick([10, 16, 20, 25, 30]), E = pick([70, 100, 200, 210]), A = PI * d * d / 4, dl = P * 1000 * L / (A * E * 1000);
    return NT(`A steel rod ${L} mm long and ${d} mm in diameter (E = ${E} GPa) carries an axial load of ${P} kN. What is its elongation (mm)?`, dl, `δ = PL/(AE) = ${P * 1000} × ${L}/(${num(A, 2)} × ${E * 1000}) = <b>${num(dl, 4)}</b> mm.`, { dp: 4, rel: .005 });
  });
  def('d-stress', 'xd-composite', 2, () => {
    const P = ri(50, 300), As = pick([500, 800, 1000, 1200]), Aa = pick([1000, 1500, 2000]), Es = 200, Ea = 70, v = R() < .5, ss = P * 1000 * Es / (As * Es + Aa * Ea), sa = ss * Ea / Es;
    return NT(`A steel bar (area ${As} mm², E = 200 GPa) and an aluminium bar (area ${Aa} mm², E = 70 GPa) of the same length are fixed between rigid plates and share a compressive load of ${P} kN. What is the stress (MPa) in the ${v ? 'steel' : 'aluminium'}?`, v ? ss : sa, `Equal strain: σ<sub>s</sub>/200 = σ<sub>a</sub>/70. Equilibrium: σ<sub>s</sub>(${As}) + σ<sub>a</sub>(${Aa}) = ${P * 1000} N. So σ<sub>s</sub> = ${P * 1000} × 200/(${As} × 200 + ${Aa} × 70) = ${num(ss, 3)} MPa and σ<sub>a</sub> = ${num(sa, 3)} MPa. Answer: <b>${num(v ? ss : sa, 2)}</b>.`, { dp: 2, rel: .005 });
  });
  def('d-stress', 'xd-therm', 2, () => {
    const L = pick([1, 2, 3]), dT = pick([30, 40, 50, 60, 80]), al = pick([12, 17, 23]), E = pick([70, 100, 200]), gap = pick([0, .2, .3, .5]), free = al * 1e-6 * dT * L * 1000, s = Math.max(0, (free - gap) / (L * 1000) * E * 1000);
    return NT(`A ${L} m bar (α = ${al} × 10⁻⁶ /K, E = ${E} GPa) is heated by ${dT} K. ${gap ? `There is a gap of ${gap} mm between its end and a rigid wall.` : 'Both ends are fixed to rigid walls.'} What compressive stress (MPa) develops?`, s, `Free expansion = αΔTL = ${num(free, 4)} mm. ${gap ? `The gap absorbs ${gap} mm, so the restrained expansion is ${num(Math.max(0, free - gap), 4)} mm.` : 'All of it is prevented.'} σ = E × restrained/L = ${E * 1000} × ${num(Math.max(0, free - gap), 4)}/${L * 1000} = <b>${num(s, 2)}</b> MPa.`, { dp: 2, tol: Math.max(.01, s * .005) });
  });
  def('d-stress', 'xd-const', 1, () => {
    const E = pick([70, 100, 200, 210]), nu = pick([.25, .3, .33]), v = ri(0, 1), val = v ? E / (3 * (1 - 2 * nu)) : E / (2 * (1 + nu));
    return NT(`For an isotropic material with E = ${E} GPa and ν = ${nu}, what is the ${v ? 'bulk modulus K' : 'shear modulus G'} (GPa)?`, val, `${v ? `E = 3K(1 − 2ν), so K = ${E}/(3 × ${num(1 - 2 * nu, 2)})` : `E = 2G(1 + ν), so G = ${E}/(2 × ${1 + nu})`} = <b>${num(val, 2)}</b> GPa.`, { dp: 2, rel: .005 });
  });
  def('d-stress', 'xd-cyl', 2, () => {
    const p = pick([1, 1.5, 2, 3, 5]), d = pick([500, 800, 1000, 1500]), t = pick([5, 8, 10, 12]), v = ri(0, 2), h = p * d / (2 * t), l = p * d / (4 * t);
    return NT(`A thin cylindrical pressure vessel of diameter ${d} mm and wall thickness ${t} mm holds an internal pressure of ${p} MPa. What is the ${['hoop (circumferential) stress', 'longitudinal stress', 'maximum in-plane shear stress'][v]} (MPa)?`, [h, l, (h - l) / 2][v], `Hoop: pd/(2t) = ${num(h, 2)} MPa. Longitudinal: pd/(4t) = ${num(l, 2)} MPa. ${v === 2 ? `In-plane τ<sub>max</sub> = (σ<sub>h</sub> − σ<sub>l</sub>)/2 = ` : 'Answer: '}<b>${num([h, l, (h - l) / 2][v], 2)}</b> MPa.`, { dp: 2, rel: .003 });
  });

  /* ---------- Stress transformation ---------- */
  def('d-mohr', 'xd-principal', 2, () => {
    const sx = ri(-8, 12) * 10, sy = ri(-8, 12) * 10, t = ri(-6, 8) * 10, c = (sx + sy) / 2, Rr = Math.sqrt(((sx - sy) / 2) ** 2 + t * t), v = ri(0, 2), val = [c + Rr, c - Rr, Rr][v];
    return NT(`At a point in plane stress, σ<sub>x</sub> = ${sx} MPa, σ<sub>y</sub> = ${sy} MPa and τ<sub>xy</sub> = ${t} MPa. What is ${['the major principal stress σ₁', 'the minor principal stress σ₂', 'the maximum in-plane shear stress'][v]} (MPa)?`, val, `Mohr's circle: centre (σ<sub>x</sub> + σ<sub>y</sub>)/2 = ${num(c, 2)}, radius √(((σ<sub>x</sub> − σ<sub>y</sub>)/2)² + τ²) = ${num(Rr, 3)}. σ₁,₂ = ${num(c, 2)} ± ${num(Rr, 3)}. Answer: <b>${num(val, 2)}</b> MPa.`, { dp: 2, tol: .02 });
  });
  def('d-mohr', 'xd-angle', 1, () => {
    let sx, sy, t; do { sx = ri(-8, 12) * 10; sy = ri(-8, 12) * 10; t = ri(-6, 8) * 10; } while (sx === sy || !t);
    const th = .5 * Math.atan(2 * t / (sx - sy)) * 180 / PI;
    return NT(`In plane stress with σ<sub>x</sub> = ${sx} MPa, σ<sub>y</sub> = ${sy} MPa and τ<sub>xy</sub> = ${t} MPa, a principal plane is at angle θ<sub>p</sub> from the x-axis, where tan 2θ<sub>p</sub> = 2τ<sub>xy</sub>/(σ<sub>x</sub> − σ<sub>y</sub>). What is θ<sub>p</sub> (degrees, in −45° to 45°)?`, th, `tan 2θ<sub>p</sub> = ${2 * t}/${sx - sy} = ${num(2 * t / (sx - sy), 4)}, so 2θ<sub>p</sub> = ${num(2 * th, 3)}° and θ<sub>p</sub> = <b>${num(th, 2)}°</b>. The other principal plane is 90° away.`, { dp: 2, tol: .05 });
  });
  def('d-mohr', 'xd-fail', 2, () => {
    const s1 = ri(4, 20) * 10, s2 = ri(-15, 15) * 10, sy = ri(25, 50) * 10, v = R() < .5, a = Math.max(s1, s2), b = Math.min(s1, s2), tres = Math.max(Math.abs(a), Math.abs(b), Math.abs(a - b)), vm = Math.sqrt(a * a - a * b + b * b), fs = sy / (v ? tres : vm);
    return NT(`The principal stresses at a critical point are ${s1} MPa and ${s2} MPa (plane stress, σ₃ = 0). The yield strength is ${sy} MPa. What is the factor of safety by the ${v ? 'maximum shear stress (Tresca)' : 'distortion energy (von Mises)'} theory?`, fs, v ? `Tresca uses the largest difference among σ₁, σ₂, σ₃ = (${a}, ${b}, 0): max(|${a}|, |${b}|, |${a} − (${b})|) = ${tres}. FS = ${sy}/${tres} = <b>${num(fs, 3)}</b>.` : `σ<sub>vm</sub> = √(σ₁² − σ₁σ₂ + σ₂²) = √(${a * a} − (${a * b}) + ${b * b}) = ${num(vm, 3)} MPa. FS = ${sy}/${num(vm, 3)} = <b>${num(fs, 3)}</b>.`, { dp: 3, rel: .003 });
  });

  /* ---------- Beams: SFD/BMD, bending and shear stress ---------- */
  const BEAM = [['simply supported beam with a central point load P', (P, w, L) => P * L / 4, 'PL/4'], ['simply supported beam with a uniformly distributed load w over the whole span', (P, w, L) => w * L * L / 8, 'wL²/8'], ['cantilever with a point load P at the free end', (P, w, L) => P * L, 'PL'], ['cantilever with a uniformly distributed load w over its length', (P, w, L) => w * L * L / 2, 'wL²/2']];
  def('d-beam', 'xd-bm', 1, () => {
    const [nm, f, fx] = pick(BEAM), P = ri(2, 20) * 5, w = ri(2, 20), L = ri(2, 8), M = f(P, w, L);
    return NT(`What is the maximum bending moment (kN·m) in a ${nm}, with ${/point/.test(nm) ? `P = ${P} kN` : `w = ${w} kN/m`} and span L = ${L} m?`, M, `M<sub>max</sub> = ${fx} = <b>${num(M, 2)}</b> kN·m, ${/simply/.test(nm) ? 'at mid-span' : 'at the fixed end'}.`, { dp: Number.isInteger(M) ? 0 : 2, tol: Number.isInteger(M) ? 0 : .01 });
  });
  def('d-beam', 'xd-bend', 2, () => {
    const b = pick([50, 80, 100, 120, 150]), h = pick([100, 150, 200, 250, 300]), M = ri(2, 40), circ = R() < .3, d = pick([40, 50, 60, 80, 100]), s = circ ? 32 * M * 1e6 / (PI * d ** 3) : 6 * M * 1e6 / (b * h * h);
    return NT(circ ? `A solid circular beam of diameter ${d} mm carries a bending moment of ${M} kN·m. What is the maximum bending stress (MPa)?` : `A rectangular beam ${b} mm wide and ${h} mm deep carries a bending moment of ${M} kN·m. What is the maximum bending stress (MPa)?`, s, circ ? `σ = M/Z with Z = πd³/32 = ${num(PI * d ** 3 / 32, 1)} mm³. σ = ${M} × 10⁶/${num(PI * d ** 3 / 32, 1)} = <b>${num(s, 2)}</b> MPa.` : `σ = My/I = M/Z with Z = bh²/6 = ${num(b * h * h / 6, 0)} mm³. σ = ${M} × 10⁶/${num(b * h * h / 6, 0)} = <b>${num(s, 2)}</b> MPa, at the top and bottom fibres.`, { dp: 2, rel: .003 });
  });
  def('d-beam', 'xd-shear', 2, () => {
    const V = ri(5, 80), b = pick([50, 80, 100]), h = pick([100, 150, 200]), d = pick([40, 60, 80]), circ = R() < .4, A = circ ? PI * d * d / 4 : b * h, t = (circ ? 4 / 3 : 1.5) * V * 1000 / A;
    return NT(`A ${circ ? `solid circular section of diameter ${d} mm` : `rectangular section ${b} mm × ${h} mm`} carries a shear force of ${V} kN. What is the maximum shear stress (MPa)?`, t, `The maximum shear stress is at the neutral axis: τ<sub>max</sub> = ${circ ? '(4/3)' : '1.5'} × V/A = ${circ ? '4/3' : '1.5'} × ${V * 1000}/${num(A, 2)} = <b>${num(t, 3)}</b> MPa.`, { dp: 3, rel: .003 });
  });

  /* ---------- Deflection ---------- */
  const DEF = [['cantilever with end load P', (P, w, L, EI) => P * L ** 3 / (3 * EI), 'PL³/(3EI)'], ['simply supported beam with central load P', (P, w, L, EI) => P * L ** 3 / (48 * EI), 'PL³/(48EI)'], ['simply supported beam with UDL w', (P, w, L, EI) => 5 * w * L ** 4 / (384 * EI), '5wL⁴/(384EI)'], ['cantilever with UDL w', (P, w, L, EI) => w * L ** 4 / (8 * EI), 'wL⁴/(8EI)']];
  def('d-defl', 'xd-defl', 2, () => {
    const [nm, f, fx] = pick(DEF), P = ri(2, 20), w = ri(2, 10), L = ri(2, 6), E = 200, I = pick([50, 80, 100, 150, 200]) * 1e6, EI = E * 1e3 * I, y = f(P * 1000, w, L * 1000, EI);
    return NT(`A ${nm} has span ${L} m, E = ${E} GPa and I = ${I / 1e6} × 10⁶ mm⁴, with ${/load P/.test(nm) ? `P = ${P} kN` : `w = ${w} kN/m`}. What is the maximum deflection (mm)?`, y, `${fx} in N and mm: EI = ${num(EI / 1e12, 3)} × 10¹² N·mm², L = ${L * 1000} mm, ${/load P/.test(nm) ? `P = ${P * 1000} N` : `w = ${w} N/mm`}. δ = <b>${num(y, 3)}</b> mm.`, { dp: 3, rel: .003 });
  });
  def('d-defl', 'xd-scale', 1, () => {
    const v = ri(0, 2), k = pick([2, 3, 1.5]), val = [k ** 3, 1 / k ** 3, k ** 4][v];
    return NT(`A cantilever carries an end load. ${[`Its length is multiplied by ${k}`, `The depth of its rectangular section is multiplied by ${k} (width unchanged)`, `It carries a UDL instead, and its length is multiplied by ${k}`][v]}. By what factor does the tip deflection change?`, val, `${['δ = PL³/(3EI) ∝ L³', 'I = bh³/12 ∝ h³, and δ ∝ 1/I', 'With a UDL, δ = wL⁴/(8EI) ∝ L⁴'][v]}: factor = <b>${num(val, 4)}</b>.`, { dp: Number.isInteger(val) ? 0 : 4, tol: Number.isInteger(val) ? 0 : .0005 });
  });
  def('d-defl', 'xd-strain-energy', 2, () => {
    const P = ri(5, 50), L = pick([1, 2, 3]), d = pick([20, 25, 30]), E = 200, A = PI * d * d / 4, U = (P * 1000) ** 2 * L * 1000 / (2 * A * E * 1000);
    return NT(`A steel rod of length ${L} m and diameter ${d} mm (E = 200 GPa) carries an axial load of ${P} kN. What strain energy (J) is stored?`, U / 1000, `U = P²L/(2AE) = (${P * 1000})² × ${L * 1000}/(2 × ${num(A, 2)} × 200000) = ${num(U, 1)} N·mm = <b>${num(U / 1000, 3)}</b> J. Castigliano: ∂U/∂P = PL/(AE) gives the elongation.`, { dp: 3, rel: .003 });
  });

  /* ---------- Torsion ---------- */
  def('d-tors', 'xd-shaft', 2, () => {
    const d = pick([30, 40, 50, 60, 80]), T = ri(1, 10), L = pick([1, 1.5, 2]), Gm = 80, v = R() < .5, J = PI * d ** 4 / 32, t = T * 1e6 * (d / 2) / J, th = T * 1e6 * L * 1000 / (Gm * 1000 * J) * 180 / PI;
    return NT(`A solid shaft of diameter ${d} mm and length ${L} m carries a torque of ${T} kN·m (G = 80 GPa). What is ${v ? 'the maximum shear stress (MPa)' : 'the angle of twist (degrees)'}?`, v ? t : th, `J = πd⁴/32 = ${num(J, 0)} mm⁴. ${v ? `τ<sub>max</sub> = Tr/J = 16T/(πd³) = ` : `θ = TL/(GJ) = ${T * 1e6} × ${L * 1000}/(80000 × ${num(J, 0)}) = ${num(th * PI / 180, 5)} rad = `}<b>${num(v ? t : th, 3)}</b>${v ? ' MPa' : '°'}.`, { dp: 3, rel: .003 });
  });
  def('d-tors', 'xd-power', 1, () => {
    const N = pick([300, 600, 1000, 1440, 3000]), P = ri(5, 100), T = P * 1000 * 60 / (2 * PI * N);
    return NT(`A shaft transmits ${P} kW at ${N} rpm. What torque (N·m) does it carry?`, T, `P = 2πNT/60, so T = 60P/(2πN) = 60 × ${P * 1000}/(2π × ${N}) = <b>${num(T, 2)}</b> N·m.`, { dp: 2, rel: .003 });
  });
  def('d-tors', 'xd-hollow', 2, () => {
    const D = pick([60, 80, 100]), k = pick([.5, .6, .75]), d = D * k, T = ri(2, 15), t = 16 * T * 1e6 * D / (PI * (D ** 4 - d ** 4));
    return NT(`A hollow shaft has outer diameter ${D} mm and inner diameter ${num(d)} mm and carries a torque of ${T} kN·m. What is the maximum shear stress (MPa)?`, t, `J = π(D⁴ − d⁴)/32 and τ<sub>max</sub> = T(D/2)/J = 16TD/(π(D⁴ − d⁴)) = 16 × ${T * 1e6} × ${D}/(π × (${D}⁴ − ${num(d)}⁴)) = <b>${num(t, 3)}</b> MPa.`, { dp: 3, rel: .003 });
  });

  /* ---------- Buckling ---------- */
  const ENDS = [['both ends pinned', 1], ['one end fixed, the other free', 2], ['both ends fixed', .5], ['one end fixed, the other pinned', 1 / Math.SQRT2]];
  def('d-buck', 'xd-euler', 2, () => {
    const [e, K] = pick(ENDS), L = pick([1, 2, 3, 4]), d = pick([30, 40, 50, 60]), E = 200, I = PI * d ** 4 / 64, P = PI * PI * E * 1000 * I / (K * L * 1000) ** 2 / 1000;
    return NT(`A solid steel column of diameter ${d} mm and length ${L} m has ${e} (E = 200 GPa). What is its Euler buckling load (kN)?`, P, `Effective length L<sub>e</sub> = ${num(K, 3)}L = ${num(K * L * 1000, 1)} mm. I = πd⁴/64 = ${num(I, 0)} mm⁴. P<sub>cr</sub> = π²EI/L<sub>e</sub>² = <b>${num(P, 2)}</b> kN.`, { dp: 2, rel: .005 });
  });
  def('d-buck', 'xd-endratio', 1, () => {
    let a, b; do { a = pick(ENDS); b = pick(ENDS); } while (a === b);
    const r = (a[1] / b[1]) ** 2;
    return NT(`Two columns are identical except for their end conditions. Column 1 has ${b[0]}; column 2 has ${a[0]}. What is the ratio of the Euler buckling load of column 1 to that of column 2?`, r, `P<sub>cr</sub> ∝ 1/L<sub>e</sub>², with L<sub>e</sub> = ${num(b[1], 3)}L and ${num(a[1], 3)}L. Ratio = (${num(a[1], 3)}/${num(b[1], 3)})² = <b>${num(r, 3)}</b>.`, { dp: Number.isInteger(r) ? 0 : 3, tol: Number.isInteger(r) ? 0 : .002 });
  });

  /* ---------- Vibrations ---------- */
  def('d-vib', 'xd-freq', 1, () => {
    const m = pick([1, 2, 5, 10, 20]), k1 = pick([1000, 2000, 4000, 5000]), k2 = pick([1000, 2000, 3000, 6000]), v = ri(0, 2), k = [k1, k1 + k2, k1 * k2 / (k1 + k2)][v], f = Math.sqrt(k / m) / (2 * PI);
    return NT(`A ${m} kg mass is supported by ${['a spring of stiffness ' + k1 + ' N/m', `two springs of stiffness ${k1} N/m and ${k2} N/m in parallel`, `two springs of stiffness ${k1} N/m and ${k2} N/m in series`][v]}. What is its natural frequency (Hz)?`, f, `${['k = ' + k1, `Parallel springs add: k = ${k1 + k2}`, `Series: 1/k = 1/${k1} + 1/${k2}, k = ${num(k, 2)}`][v]} N/m. f = (1/2π)√(k/m) = <b>${num(f, 3)}</b> Hz.`, { dp: 3, rel: .003 });
  });
  def('d-vib', 'xd-damp', 2, () => {
    const m = pick([2, 5, 10]), k = pick([2000, 5000, 8000]), c = ri(5, 60) * (m > 5 ? 2 : 1), z = c / (2 * Math.sqrt(k * m)), v = ri(0, 2), dl = 2 * PI * z / Math.sqrt(1 - z * z), n = ri(2, 5);
    const val = [z, dl, Math.exp(n * dl)][v];
    return NT(`A mass–spring–damper has m = ${m} kg, k = ${k} N/m and c = ${c} N·s/m. What is ${['the damping ratio ζ', 'the logarithmic decrement', `the ratio of an amplitude to the amplitude ${n} cycles later`][v]}?`, val, `ζ = c/(2√(km)) = ${c}/(2√${k * m}) = ${num(z, 4)}. δ = 2πζ/√(1 − ζ²) = ${num(dl, 4)}. ${v === 2 ? `After ${n} cycles the ratio is e<sup>${n}δ</sup> = ` : 'Answer: '}<b>${num(val, 3)}</b>.`, { dp: 3, rel: .004 });
  });
  def('d-vib', 'xd-static', 1, () => {
    const d = pick([1, 2, 5, 10, 25]), f = Math.sqrt(g / (d / 1000)) / (2 * PI);
    return NT(`A machine on springs sinks ${d} mm under its own weight. What is its natural frequency of vertical vibration (Hz)? (g = 9.81 m/s²)`, f, `k/m = g/δ<sub>st</sub>, so f = (1/2π)√(g/δ<sub>st</sub>) = (1/2π)√(9.81/${d / 1000}) = <b>${num(f, 3)}</b> Hz.`, { dp: 3, rel: .003 });
  });
})(typeof self !== 'undefined' ? self : this);
