/* XE-E Thermodynamics templates. Air: R = 0.287 kJ/kg·K, cp = 1.005, cv = 0.718, γ = 1.4 */
(function (root) {
  const G = typeof module !== 'undefined' ? require('./gen.js') : root.Gen;
  const { def, N, X, MS, NT, ri, R, pick, shuf, num } = G;
  const Ra = .287, cp = 1.005, cv = .718, ga = 1.4, K = c => c + 273.15, ln = Math.log;

  /* ---------- Basics, work ---------- */
  def('e-basic', 'xe-scale', 1, () => {
    const a = ri(-20, 20), b = a + ri(5, 30) * 10, t = ri(10, 90), v = a + (b - a) * t / 100;
    return NT(`A new temperature scale reads ${a}° at the ice point and ${b}° at the steam point, and is linear in Celsius temperature. What does it read at ${t} °C?`, v, `Linear scale: reading = ${a} + (${b} − ${a}) × ${t}/100 = <b>${num(v, 2)}</b>°.`, { dp: Number.isInteger(v) ? 0 : 2, tol: Number.isInteger(v) ? 0 : .01 });
  });
  def('e-basic', 'xe-wiso', 1, () => {
    const p1 = pick([100, 200, 500, 1000]), V1 = pick([.05, .1, .2, .5]), r = pick([2, 3, 4, 5]), comp = R() < .5, W = p1 * V1 * ln(comp ? 1 / r : r);
    return NT(`A gas at ${p1} kPa and ${V1} m³ is ${comp ? 'compressed' : 'expanded'} isothermally (quasi-statically) to ${comp ? num(V1 / r, 4) : num(V1 * r, 3)} m³. What is the work done by the gas (kJ)?`, W, `W = p₁V₁ ln(V₂/V₁) = ${p1} × ${V1} × ln(${comp ? '1/' + r : r}) = <b>${num(W, 3)}</b> kJ.${comp ? ' Negative: work is done on the gas.' : ''}`, { dp: 3, tol: Math.max(.002, Math.abs(W) * .003) });
  });
  def('e-basic', 'xe-wpoly', 2, () => {
    const p1 = pick([100, 150, 200]), V1 = pick([.1, .2, .3, .5]), n = pick([1.2, 1.25, 1.3, 1.35]), r = pick([2, 3, 4, 5]), V2 = V1 / r, p2 = p1 * r ** n, W = (p1 * V1 - p2 * V2) / (n - 1);
    return NT(`Air at ${p1} kPa and ${V1} m³ is compressed polytropically (pV<sup>${n}</sup> = constant) to ${num(V2, 4)} m³. What is the work done by the air (kJ)?`, W, `p₂ = p₁(V₁/V₂)<sup>n</sup> = ${p1} × ${r}<sup>${n}</sup> = ${num(p2, 2)} kPa. W = (p₁V₁ − p₂V₂)/(n − 1) = (${num(p1 * V1, 3)} − ${num(p2 * V2, 3)})/${num(n - 1, 2)} = <b>${num(W, 2)}</b> kJ (negative: work done on the air).`, { dp: 2, tol: Math.abs(W) * .004 });
  });

  /* ---------- First law, closed systems ---------- */
  def('e-first', 'xe-adiab', 2, () => {
    const T1 = pick([300, 310, 320]), r = pick([6, 8, 10, 12, 16]), v = R() < .5, T2 = T1 * r ** (ga - 1), p1 = pick([100, 101.325]);
    return v ? NT(`Air at ${T1} K is compressed reversibly and adiabatically with a volume ratio of ${r}. What is the final temperature (K)? (γ = 1.4)`, T2, `T₂ = T₁(V₁/V₂)<sup>γ−1</sup> = ${T1} × ${r}<sup>0.4</sup> = <b>${num(T2, 1)}</b> K.`, { dp: 1, rel: .002 }) : NT(`Air at ${p1} kPa and ${T1} K is compressed reversibly and adiabatically with a volume ratio of ${r}. What is the work done on the air per kg (kJ/kg)? (cv = 0.718 kJ/kg·K, γ = 1.4)`, cv * (T2 - T1), `T₂ = ${T1} × ${r}<sup>0.4</sup> = ${num(T2, 2)} K. With Q = 0, W<sub>on</sub> = ΔU = c<sub>v</sub>(T₂ − T₁) = 0.718 × ${num(T2 - T1, 2)} = <b>${num(cv * (T2 - T1), 2)}</b> kJ/kg.`, { dp: 2, rel: .003 });
  });
  def('e-first', 'xe-du', 1, () => {
    const m = pick([1, 2, 3, 5]), T1 = ri(20, 50), T2 = T1 + ri(5, 40) * 10, v = R() < .5, val = m * (v ? cv : cp) * (T2 - T1);
    return NT(`${m} kg of air is heated from ${T1} °C to ${T2} °C. What is the change in its ${v ? 'internal energy' : 'enthalpy'} (kJ)? (cp = 1.005, cv = 0.718 kJ/kg·K)`, val, `For an ideal gas Δ${v ? 'U = mc<sub>v</sub>' : 'H = mc<sub>p</sub>'}ΔT = ${m} × ${v ? cv : cp} × ${T2 - T1} = <b>${num(val, 2)}</b> kJ, whatever the process.`, { dp: 2, rel: .002 });
  });
  def('e-first', 'xe-qpoly', 2, () => {
    const n = pick([1.2, 1.25, 1.3]), T1 = pick([300, 350, 400]), T2 = T1 + ri(10, 30) * 10, m = pick([1, 2]), W = m * Ra * (T1 - T2) / (n - 1), dU = m * cv * (T2 - T1), Q = dU + W;
    return NT(`${m} kg of air is compressed polytropically (n = ${n}) from ${T1} K to ${T2} K. What is the heat transfer (kJ), taking heat added as positive? (R = 0.287, cv = 0.718 kJ/kg·K)`, Q, `W = mR(T₁ − T₂)/(n − 1) = ${m} × 0.287 × (${T1 - T2})/${num(n - 1, 2)} = ${num(W, 3)} kJ. ΔU = mc<sub>v</sub>ΔT = ${num(dU, 3)} kJ. Q = ΔU + W = <b>${num(Q, 2)}</b> kJ${Q < 0 ? ' (heat is rejected)' : ''}.`, { dp: 2, tol: Math.abs(Q) * .004 + .01 });
  });

  /* ---------- First law, open systems ---------- */
  def('e-open', 'xe-nozzle', 2, () => {
    const h1 = ri(2900, 3300), dh = ri(50, 300), V1 = pick([0, 10, 20, 50]), V2 = Math.sqrt(V1 * V1 + 2000 * dh);
    return NT(`Steam enters an adiabatic nozzle with enthalpy ${h1} kJ/kg and velocity ${V1} m/s, and leaves with enthalpy ${h1 - dh} kJ/kg. What is the exit velocity (m/s)?`, V2, `Steady-flow energy equation with no work or heat: V₂²/2 = V₁²/2 + (h₁ − h₂). V₂ = √(${V1}² + 2 × ${dh} × 1000) = <b>${num(V2, 1)}</b> m/s. (Convert kJ/kg to J/kg.)`, { dp: 1, rel: .002 });
  });
  def('e-open', 'xe-turb', 1, () => {
    const m = pick([1, 2, 5, 10]), h1 = ri(2800, 3400), h2 = h1 - ri(300, 900), V1 = pick([30, 50, 80]), V2 = pick([100, 120, 150]), q = pick([0, 0, 10, 20]), W = m * (h1 - h2 + (V1 * V1 - V2 * V2) / 2000 - q);
    return NT(`Steam flows through a turbine at ${m} kg/s, entering at h = ${h1} kJ/kg, V = ${V1} m/s and leaving at h = ${h2} kJ/kg, V = ${V2} m/s.${q ? ` The heat loss is ${q} kJ/kg.` : ' The turbine is adiabatic.'} Neglecting potential energy, what is the power output (kW)?`, W, `W = ṁ[(h₁ − h₂) + (V₁² − V₂²)/2000 − q] = ${m} × [${h1 - h2} + (${V1 * V1} − ${V2 * V2})/2000${q ? ' − ' + q : ''}] = <b>${num(W, 1)}</b> kW.`, { dp: 1, rel: .002 });
  });
  def('e-open', 'xe-mixing', 2, () => {
    const m1 = ri(1, 5), m2 = ri(1, 5), T1 = ri(10, 40), T2 = ri(60, 95), T3 = (m1 * T1 + m2 * T2) / (m1 + m2);
    return NT(`In a steady adiabatic mixing chamber, ${m1} kg/s of water at ${T1} °C mixes with ${m2} kg/s of water at ${T2} °C. Taking constant specific heat, what is the exit temperature (°C)?`, T3, `Energy balance: ṁ₁cT₁ + ṁ₂cT₂ = (ṁ₁ + ṁ₂)cT₃, so T₃ = (${m1} × ${T1} + ${m2} × ${T2})/${m1 + m2} = <b>${num(T3, 2)}</b> °C.`, { dp: 2, tol: .01 });
  });
  def('e-open', 'xe-comp', 2, () => {
    const m = pick([.5, 1, 2]), T1 = pick([290, 300, 310]), rp = pick([4, 6, 8, 10]), eta = pick([.8, .85, .9]), T2s = T1 * rp ** (.4 / 1.4), T2 = T1 + (T2s - T1) / eta, W = m * cp * (T2 - T1);
    return NT(`An adiabatic air compressor with isentropic efficiency ${eta} takes in ${m} kg/s at ${T1} K and has a pressure ratio of ${rp}. What power does it need (kW)? (cp = 1.005 kJ/kg·K, γ = 1.4)`, W, `Isentropic exit: T₂s = ${T1} × ${rp}<sup>0.286</sup> = ${num(T2s, 2)} K. Actual: T₂ = T₁ + (T₂s − T₁)/η = ${num(T2, 2)} K. Power = ṁc<sub>p</sub>(T₂ − T₁) = <b>${num(W, 1)}</b> kW.`, { dp: 1, rel: .003 });
  });

  /* ---------- Second law ---------- */
  def('e-second', 'xe-carnot', 1, () => {
    const Th = ri(15, 60) * 10, Tl = ri(-20, 40), v = ri(0, 2);
    const Tr = [[Th, Tl], [ri(20, 40), ri(-25, 5)], [ri(25, 50), ri(-10, 10)]][v], H2 = K(Tr[0]), L2 = K(Tr[1]), val2 = [1 - L2 / H2, L2 / (H2 - L2), H2 / (H2 - L2)][v];
    return NT(`A reversible ${['heat engine', 'refrigerator', 'heat pump'][v]} works between reservoirs at ${Tr[0]} °C and ${Tr[1]} °C. What is its ${v ? 'COP' : 'thermal efficiency'}?`, val2, `Convert to kelvin: ${num(H2, 2)} K and ${num(L2, 2)} K. ${['η = 1 − T<sub>L</sub>/T<sub>H</sub>', 'COP<sub>R</sub> = T<sub>L</sub>/(T<sub>H</sub> − T<sub>L</sub>)', 'COP<sub>HP</sub> = T<sub>H</sub>/(T<sub>H</sub> − T<sub>L</sub>)'][v]} = <b>${num(val2, 3)}</b>.`, { dp: 3, rel: .002 });
  });
  def('e-second', 'xe-claim', 2, () => {
    let TH, TL, Q1, ec, kind, W; do { TH = pick([800, 1000, 1200]); TL = pick([300, 350, 400]); Q1 = ri(5, 20) * 100; ec = 1 - TL / TH; kind = ri(0, 2); W = kind === 1 ? Q1 * ec : Math.round(Q1 * (kind === 0 ? ec * pick([.5, .7, .85]) : Math.min(.97, ec + pick([.05, .1, .15])))); } while (Math.abs(W - Math.round(W)) > 1e-9 || W >= Q1);
    W = Math.round(W); const s = Q1 / TH - (Q1 - W) / TL;
    const O = ['Irreversible (possible)', 'Reversible', 'Impossible', 'Cannot be decided without the working fluid'], k = Math.abs(s) < 1e-9 ? 1 : s < 0 ? 0 : 2;
    return X(`An engine receives ${Q1} kJ from a reservoir at ${TH} K, rejects heat to a reservoir at ${TL} K, and produces ${W} kJ of work per cycle. The cycle is`, O[k], O.filter((_, i) => i !== k), `Clausius inequality: ∮δQ/T = ${Q1}/${TH} − ${Q1 - W}/${TL} = ${num(s, 4)} kJ/K. ${k === 0 ? 'It is negative, so the cycle is possible and irreversible.' : k === 1 ? 'It is exactly zero, so the cycle is reversible (its efficiency equals the Carnot value ' + num(ec, 4) + ').' : 'It is positive, so the cycle violates the second law: its efficiency ' + num(W / Q1, 3) + ' exceeds the Carnot limit ' + num(ec, 3) + '.'} Answer: <b>${O[k]}</b>.`);
  });
  def('e-second', 'xe-series', 2, () => {
    const T1 = pick([900, 1000, 1200, 1600]), T3 = pick([300, 400]), v = R() < .5, Tm = v ? Math.sqrt(T1 * T3) : (T1 + T3) / 2;
    return NT(`Two reversible engines operate in series between ${T1} K and ${T3} K: the first rejects heat to an intermediate reservoir at T, which feeds the second. If the two engines have equal ${v ? 'efficiencies' : 'work outputs'}, what is T (K)?`, Tm, v ? `Equal efficiency: 1 − T/${T1} = 1 − ${T3}/T, so T = √(${T1} × ${T3}) = <b>${num(Tm, 1)}</b> K.` : `For reversible engines W ∝ temperature drop, so equal work means equal drops: T = (${T1} + ${T3})/2 = <b>${num(Tm, 1)}</b> K.`, { dp: 1, rel: .002 });
  });

  /* ---------- Entropy ---------- */
  def('e-entropy', 'xe-dsgas', 2, () => {
    const T1 = pick([300, 320]), T2 = pick([400, 500, 600, 800]), p1 = pick([100, 200]), p2 = pick([300, 500, 800, 1000]), ds = cp * ln(T2 / T1) - Ra * ln(p2 / p1);
    return NT(`Air goes from ${p1} kPa, ${T1} K to ${p2} kPa, ${T2} K. What is its specific entropy change (kJ/kg·K)? (cp = 1.005, R = 0.287 kJ/kg·K)`, ds, `Δs = c<sub>p</sub> ln(T₂/T₁) − R ln(p₂/p₁) = 1.005 ln(${num(T2 / T1, 4)}) − 0.287 ln(${num(p2 / p1, 4)}) = <b>${num(ds, 4)}</b> kJ/kg·K.`, { dp: 4, tol: .0005 });
  });
  def('e-entropy', 'xe-dsliq', 1, () => {
    const m = pick([1, 2, 5]), T1 = ri(10, 30), T2 = ri(50, 95), c = 4.18, ds = m * c * ln(K(T2) / K(T1));
    return NT(`${m} kg of water (c = 4.18 kJ/kg·K) is heated from ${T1} °C to ${T2} °C. What is its entropy change (kJ/K)?`, ds, `ΔS = mc ln(T₂/T₁) with kelvin temperatures: ${m} × 4.18 × ln(${num(K(T2), 2)}/${num(K(T1), 2)}) = <b>${num(ds, 4)}</b> kJ/K.`, { dp: 4, tol: .0005 });
  });
  def('e-entropy', 'xe-sgen', 2, () => {
    const Q = ri(1, 20) * 100, T1 = pick([500, 600, 800, 1000]), T2 = pick([300, 350, 400]), v = R() < .5;
    if (v) return NT(`${Q} kJ of heat flows directly from a reservoir at ${T1} K to a reservoir at ${T2} K. What is the entropy generated (kJ/K)?`, Q / T2 - Q / T1, `S<sub>gen</sub> = Q/T<sub>cold</sub> − Q/T<sub>hot</sub> = ${Q}/${T2} − ${Q}/${T1} = <b>${num(Q / T2 - Q / T1, 4)}</b> kJ/K. It is positive, as it must be.`, { dp: 4, tol: .0005 });
    const m = pick([1, 2]), a = ri(10, 30), b = ri(60, 90), c = 4.18, Tf = (a + b) / 2, s = m * c * (ln(K(Tf) / K(a)) + ln(K(Tf) / K(b)));
    return NT(`${m} kg of water at ${a} °C and ${m} kg of water at ${b} °C are mixed adiabatically (c = 4.18 kJ/kg·K). What is the entropy generated (kJ/K)?`, s, `Equal masses reach ${num(Tf, 1)} °C. S<sub>gen</sub> = mc[ln(T<sub>f</sub>/T₁) + ln(T<sub>f</sub>/T₂)] = ${m} × 4.18 × [ln(${num(K(Tf), 2)}/${num(K(a), 2)}) + ln(${num(K(Tf), 2)}/${num(K(b), 2)})] = <b>${num(s, 4)}</b> kJ/K.`, { dp: 4, tol: .0005 });
  });
  def('e-entropy', 'xe-isen', 2, () => {
    const T1 = pick([1000, 1100, 1200, 1400]), rp = pick([4, 6, 8, 10]), eta = pick([.8, .85, .88, .9]), T2s = T1 / rp ** (.4 / 1.4), T2 = T1 - eta * (T1 - T2s), v = R() < .5;
    return v ? NT(`Air expands adiabatically in a turbine from ${T1} K with a pressure ratio of ${rp}. The actual exit temperature is ${num(T2, 1)} K. What is the isentropic efficiency? (γ = 1.4)`, eta, `T₂s = T₁/r<sub>p</sub><sup>(γ−1)/γ</sup> = ${T1}/${rp}<sup>0.2857</sup> = ${num(T2s, 2)} K. η = (T₁ − T₂)/(T₁ − T₂s) = ${num(T1 - T2, 2)}/${num(T1 - T2s, 2)} = <b>${num(eta, 3)}</b>.`, { dp: 3, tol: .003 }) : NT(`Air expands adiabatically in a turbine from ${T1} K with a pressure ratio of ${rp} and isentropic efficiency ${eta}. What is the actual exit temperature (K)? (γ = 1.4)`, T2, `T₂s = ${T1}/${rp}<sup>0.2857</sup> = ${num(T2s, 2)} K. T₂ = T₁ − η(T₁ − T₂s) = <b>${num(T2, 1)}</b> K.`, { dp: 1, rel: .002 });
  });

  /* ---------- Exergy ---------- */
  def('e-exergy', 'xe-exq', 2, () => {
    const Q = ri(1, 20) * 100, T = pick([500, 600, 800, 1000, 1200]), T0 = pick([290, 298, 300]), v = R() < .5, T2 = pick([400, 450]);
    if (v) return NT(`${Q} kJ of heat is available from a reservoir at ${T} K. The surroundings are at ${T0} K. What is the maximum useful work (exergy) obtainable (kJ)?`, Q * (1 - T0 / T), `Exergy of heat = Q(1 − T₀/T) = ${Q} × (1 − ${T0}/${T}) = <b>${num(Q * (1 - T0 / T), 2)}</b> kJ. The rest, QT₀/T, is unavailable energy.`, { dp: 2, rel: .002 });
    const I = T0 * (Q / T2 - Q / T);
    return NT(`${Q} kJ of heat is transferred from a reservoir at ${T} K to one at ${T2} K, with surroundings at ${T0} K. What is the loss of exergy (irreversibility) in kJ?`, I, `Gouy–Stodola: I = T₀S<sub>gen</sub> = ${T0} × (${Q}/${T2} − ${Q}/${T}) = <b>${num(I, 2)}</b> kJ.`, { dp: 2, rel: .002 });
  });

  /* ---------- Pure substances, mixtures ---------- */
  def('e-pure', 'xe-quality', 1, () => {
    const hf = pick([417.4, 504.7, 640.2, 762.8]), hfg = pick([2258, 2201.6, 2133.8, 2015.3]), x = pick([.7, .8, .85, .9, .95]), v = R() < .5, h = hf + x * hfg;
    return v ? NT(`Wet steam has quality ${x}. At its pressure h<sub>f</sub> = ${hf} kJ/kg and h<sub>fg</sub> = ${hfg} kJ/kg. What is its specific enthalpy (kJ/kg)?`, h, `h = h<sub>f</sub> + x h<sub>fg</sub> = ${hf} + ${x} × ${hfg} = <b>${num(h, 1)}</b> kJ/kg.`, { dp: 1, rel: .001 }) : NT(`Wet steam has specific enthalpy ${num(h, 1)} kJ/kg. At its pressure h<sub>f</sub> = ${hf} kJ/kg and h<sub>fg</sub> = ${hfg} kJ/kg. What is its dryness fraction (quality)?`, x, `x = (h − h<sub>f</sub>)/h<sub>fg</sub> = (${num(h, 1)} − ${hf})/${hfg} = <b>${num(x, 3)}</b>.`, { dp: 3, tol: .003 });
  });
  def('e-pure', 'xe-gasmix', 2, () => {
    const a = ri(1, 5), b = ri(1, 5), M = [[28, 'N₂'], [32, 'O₂'], [44, 'CO₂'], [2, 'H₂'], [4, 'He']], [g1, g2] = shuf(M).slice(0, 2), n1 = a / g1[0], n2 = b / g2[0], p = pick([100, 200, 500]), v = R() < .5, y1 = n1 / (n1 + n2), Rm = 8.314 * (n1 + n2) / (a + b);
    return v ? NT(`A rigid tank holds ${a} kg of ${g1[1]} (M = ${g1[0]}) and ${b} kg of ${g2[1]} (M = ${g2[0]}) at a total pressure of ${p} kPa. What is the partial pressure of ${g1[1]} (kPa)?`, y1 * p, `Moles: ${num(n1, 4)} and ${num(n2, 4)} kmol. Mole fraction y = ${num(y1, 4)}. Dalton: p<sub>i</sub> = y<sub>i</sub>p = <b>${num(y1 * p, 2)}</b> kPa. Mass fractions would give the wrong answer.`, { dp: 2, rel: .003 }) : NT(`A mixture contains ${a} kg of ${g1[1]} (M = ${g1[0]}) and ${b} kg of ${g2[1]} (M = ${g2[0]}). What is the gas constant of the mixture (kJ/kg·K)? (R̄ = 8.314 kJ/kmol·K)`, Rm, `R<sub>mix</sub> = R̄ × (total moles)/(total mass) = 8.314 × (${num(n1, 4)} + ${num(n2, 4)})/${a + b} = <b>${num(Rm, 4)}</b> kJ/kg·K.`, { dp: 4, rel: .002 });
  });
  def('e-pure', 'xe-clap', 2, () => {
    const p1 = 101.325, T1 = 373.15, hfg = 2257, Rw = .4615, T2 = pick([363.15, 383.15, 393.15, 353.15]), p2 = p1 * Math.exp(hfg / Rw * (1 / T1 - 1 / T2));
    return NT(`Water boils at 101.325 kPa at 373.15 K with h<sub>fg</sub> = 2257 kJ/kg. Treating the vapour as an ideal gas (R = 0.4615 kJ/kg·K) and h<sub>fg</sub> as constant, estimate the saturation pressure (kPa) at ${T2} K using the Clausius–Clapeyron equation.`, p2, `ln(p₂/p₁) = (h<sub>fg</sub>/R)(1/T₁ − 1/T₂) = (2257/0.4615)(1/373.15 − 1/${T2}) = ${num(hfg / Rw * (1 / T1 - 1 / T2), 4)}. p₂ = 101.325 × e<sup>${num(hfg / Rw * (1 / T1 - 1 / T2), 4)}</sup> = <b>${num(p2, 2)}</b> kPa.`, { dp: 2, rel: .004 });
  });

  /* ---------- Power cycles ---------- */
  def('e-cycles', 'xe-otto', 1, () => {
    const r = pick([6, 8, 9, 10, 12]), v = R() < .5, br = pick([6, 8, 10, 12]), e = v ? 1 - 1 / r ** .4 : 1 - 1 / br ** (.4 / 1.4);
    return NT(v ? `What is the air-standard efficiency of an Otto cycle with compression ratio ${r}? (γ = 1.4)` : `What is the air-standard efficiency of an ideal Brayton cycle with pressure ratio ${br}? (γ = 1.4)`, e, v ? `η = 1 − 1/r<sup>γ−1</sup> = 1 − 1/${r}<sup>0.4</sup> = <b>${num(e, 4)}</b>.` : `η = 1 − 1/r<sub>p</sub><sup>(γ−1)/γ</sup> = 1 − 1/${br}<sup>0.2857</sup> = <b>${num(e, 4)}</b>.`, { dp: 4, tol: .0005 });
  });
  def('e-cycles', 'xe-diesel', 2, () => {
    const r = pick([14, 16, 18, 20, 22]), rc = pick([1.5, 2, 2.5, 3]), e = 1 - (rc ** ga - 1) / (r ** (ga - 1) * ga * (rc - 1));
    return NT(`What is the air-standard efficiency of a Diesel cycle with compression ratio ${r} and cut-off ratio ${rc}? (γ = 1.4)`, e, `η = 1 − (1/r<sup>γ−1</sup>) × (r<sub>c</sub><sup>γ</sup> − 1)/(γ(r<sub>c</sub> − 1)) = 1 − (1/${r}<sup>0.4</sup>) × (${rc}<sup>1.4</sup> − 1)/(1.4 × ${rc - 1}) = <b>${num(e, 4)}</b>. For the same r it is below the Otto efficiency ${num(1 - 1 / r ** .4, 4)}.`, { dp: 4, tol: .0005 });
  });
  def('e-cycles', 'xe-brayw', 2, () => {
    const T1 = pick([290, 300]), T3 = pick([1100, 1200, 1300, 1400]), rp = pick([6, 8, 10, 12]), x = rp ** (.4 / 1.4), T2 = T1 * x, T4 = T3 / x, w = cp * ((T3 - T4) - (T2 - T1)), v = R() < .5, bwr = (T2 - T1) / (T3 - T4);
    return NT(`An ideal Brayton cycle has compressor inlet ${T1} K, turbine inlet ${T3} K and pressure ratio ${rp}. What is ${v ? 'the net work per kg of air (kJ/kg)' : 'the back work ratio (compressor work/turbine work)'}? (cp = 1.005 kJ/kg·K, γ = 1.4)`, v ? w : bwr, `r<sub>p</sub><sup>0.2857</sup> = ${num(x, 4)}: T₂ = ${num(T2, 2)} K, T₄ = ${num(T4, 2)} K. Turbine work = c<sub>p</sub>(T₃ − T₄) = ${num(cp * (T3 - T4), 2)}; compressor work = c<sub>p</sub>(T₂ − T₁) = ${num(cp * (T2 - T1), 2)} kJ/kg. ${v ? 'Net' : 'Ratio'} = <b>${num(v ? w : bwr, v ? 2 : 4)}</b>.`, { dp: v ? 2 : 4, rel: .003 });
  });
  def('e-cycles', 'xe-rankine', 2, () => {
    const h1 = pick([191.8, 251.4, 173.9]), wp = pick([4, 8, 10, 12]), h3 = ri(3100, 3500), h4 = h3 - ri(900, 1300), eff = ((h3 - h4) - wp) / (h3 - (h1 + wp));
    return NT(`In a Rankine cycle the pump inlet enthalpy is ${h1} kJ/kg, the pump work is ${wp} kJ/kg, the turbine inlet enthalpy is ${h3} kJ/kg and the turbine exit enthalpy is ${h4} kJ/kg. What is the cycle efficiency?`, eff, `h₂ = h₁ + w<sub>p</sub> = ${num(h1 + wp, 1)}. Net work = (${h3} − ${h4}) − ${wp} = ${h3 - h4 - wp} kJ/kg. Heat added = ${h3} − ${num(h1 + wp, 1)} = ${num(h3 - h1 - wp, 1)} kJ/kg. η = <b>${num(eff, 4)}</b>.`, { dp: 4, tol: .0005 });
  });

  /* ---------- Refrigeration, psychrometry ---------- */
  def('e-refrig', 'xe-vcr', 2, () => {
    const h1 = ri(380, 410), h2 = h1 + ri(25, 50), h3 = ri(230, 270), m = pick([.05, .1, .2]), v = R() < .5, cop = (h1 - h3) / (h2 - h1), cap = m * (h1 - h3);
    return NT(`A vapour-compression refrigerator has enthalpies: evaporator exit (compressor inlet) ${h1} kJ/kg, compressor exit ${h2} kJ/kg, condenser exit ${h3} kJ/kg (throttled to the evaporator). ${v ? 'What is its COP?' : `The refrigerant flow is ${m} kg/s. What is the refrigeration capacity (kW)?`}`, v ? cop : cap, `Throttling keeps enthalpy constant: h₄ = h₃ = ${h3}. Refrigerating effect = h₁ − h₄ = ${h1 - h3} kJ/kg; compressor work = h₂ − h₁ = ${h2 - h1} kJ/kg. ${v ? `COP = ${h1 - h3}/${h2 - h1} = ` : `Capacity = ṁ(h₁ − h₄) = ${m} × ${h1 - h3} = `}<b>${num(v ? cop : cap, 3)}</b>.`, { dp: 3, rel: .002 });
  });
  def('e-refrig', 'xe-psy', 2, () => {
    const p = pick([100, 101.325]), ps = pick([2.339, 3.169, 4.246, 5.628, 7.384]), phi = pick([.4, .5, .6, .7, .8]), pv = phi * ps, w = .622 * pv / (p - pv), v = R() < .5;
    return v ? NT(`Moist air at ${p} kPa has relative humidity ${phi * 100}%. The saturation pressure of water at its temperature is ${ps} kPa. What is its specific humidity (kg water/kg dry air)?`, w, `p<sub>v</sub> = φp<sub>s</sub> = ${num(pv, 4)} kPa. ω = 0.622p<sub>v</sub>/(p − p<sub>v</sub>) = 0.622 × ${num(pv, 4)}/${num(p - pv, 4)} = <b>${num(w, 5)}</b>.`, { dp: 5, rel: .003 }) : NT(`Moist air at ${p} kPa has specific humidity ${num(w, 5)} kg/kg dry air. The saturation pressure at its temperature is ${ps} kPa. What is its relative humidity (as a fraction)?`, phi, `From ω = 0.622p<sub>v</sub>/(p − p<sub>v</sub>): p<sub>v</sub> = ωp/(0.622 + ω) = ${num(pv, 4)} kPa. φ = p<sub>v</sub>/p<sub>s</sub> = <b>${num(phi, 3)}</b>.`, { dp: 3, tol: .003 });
  });
  def('e-refrig', 'xe-hp', 1, () => {
    const W = ri(1, 10), cop = pick([2.5, 3, 3.5, 4, 5]), v = R() < .5;
    return NT(`A ${v ? 'refrigerator' : 'heat pump'} has a COP of ${cop} and draws ${W} kW of power. What is the heat ${v ? 'removed from the cold space' : 'delivered to the warm space'} (kW)?`, cop * W, `${v ? 'COP<sub>R</sub> = Q<sub>L</sub>/W' : 'COP<sub>HP</sub> = Q<sub>H</sub>/W'}, so Q = ${cop} × ${W} = <b>${num(cop * W, 2)}</b> kW. Also COP<sub>HP</sub> = COP<sub>R</sub> + 1 for the same machine.`, { dp: 2, tol: .01 });
  });
})(typeof self !== 'undefined' ? self : this);
