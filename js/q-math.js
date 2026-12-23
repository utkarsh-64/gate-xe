/* XE-A Engineering Mathematics templates */
(function (root) {
  const G = typeof module !== 'undefined' ? require('./gen.js') : root.Gen;
  const { def, N, X, Q, MS, NT, ri, R, pick, shuf, C, F, fr, num, gcd } = G;
  const mat = M => `<span class="mat"><table>${M.map(r => `<tr>${r.map(x => `<td>${x < 0 ? '−' + -x : x}</td>`).join('')}</tr>`).join('')}</table></span>`;
  const det = M => M.length === 1 ? M[0][0] : M[0].reduce((s, x, j) => s + (j % 2 ? -1 : 1) * x * det(M.slice(1).map(r => r.filter((_, k) => k !== j))), 0);
  const mul = (A, B) => A.map(r => B[0].map((_, j) => r.reduce((s, x, k) => s + x * B[k][j], 0)));
  const sg = x => x < 0 ? ' − ' + -x : ' + ' + x, cf = (c, v) => c === 1 ? v : c === -1 ? '−' + v : c + v;
  const PI = Math.PI;

  /* ---------- Linear algebra ---------- */
  def('a-la', 'xa-eig', 1, () => {
    let a, b, c, d, l1, l2; do { l1 = ri(-4, 7); l2 = ri(-4, 7); a = ri(-3, 6); d = l1 + l2 - a; const p = a * d - l1 * l2; const dv = [1, 2, 3, -1, -2, -3, 4, 6].filter(x => p % x === 0 && Math.abs(p / x) <= 9); if (!dv.length || p === 0) { b = 0; continue; } b = pick(dv); c = p / b; } while (!b || l1 === l2);
    const v = ri(0, 2), ans = [Math.max(l1, l2), Math.min(l1, l2), l1 * l1 + l2 * l2][v];
    return NT(`What is ${['the largest eigenvalue', 'the smallest eigenvalue', 'the sum of the squares of the eigenvalues'][v]} of ${mat([[a, b], [c, d]])}?`, ans, `Characteristic equation: λ² − (trace)λ + det = 0 with trace ${a + d} and det ${a * d - b * c}. The roots are ${l1} and ${l2}. ${v === 2 ? `Sum of squares = ${l1 * l1} + ${l2 * l2} = ` : ''}<b>${ans}</b>.${v === 2 ? ' (Equivalently trace(A²).)' : ''}`);
  });
  def('a-la', 'xa-rank', 1, () => {
    let B; do B = Array.from({ length: 2 }, () => Array.from({ length: 4 }, () => ri(-2, 3))); while (B[0][0] * B[1][1] - B[0][1] * B[1][0] === 0);
    const r = R() < .5 ? 2 : 3, a = ri(-2, 2) || 1, b = ri(-2, 2) || 1; let third = B[0].map((x, i) => a * x + b * B[1][i]); if (r === 3) third = third.map((x, i) => i === 3 ? x + pick([1, 2, -1]) : x);
    const M = shuf([B[0], B[1], third]);
    return NT(`What is the rank of ${mat(M)}?`, r, r === 2 ? `One row equals ${a} × (one other row) + ${b} × (the remaining row), so only two rows are independent: rank <b>2</b>.` : `The first three columns satisfy one dependency, but the last column breaks it, so the three rows are independent: rank <b>3</b>.`);
  });
  def('a-la', 'xa-sys', 2, () => {
    let r1, r2; do { r1 = [1, ri(1, 3), ri(1, 3)]; r2 = [1, ri(1, 4), ri(1, 5)]; } while (r1[1] === r2[1]);
    const b1 = ri(3, 12), b2 = ri(5, 20), c = r2[2], v = ri(0, 2), lin = r => `x${sg(r[1]).replace(' 1', ' ')}y${sg(r[2]).replace(/ 1$/, ' ')}z`.replace('+  y', '+ y').replace(/\+ (\d)y/, '+ $1y');
    const O = [`λ = ${c} and μ = ${b2}`, `λ = ${c} and μ ≠ ${b2}`, `λ ≠ ${c}, for any μ`, `λ ≠ ${c} and μ = ${b2}`], k = [0, 1, 2][v], ask = ['has infinitely many solutions', 'has no solution', 'has a unique solution'][v];
    const eq = (r, b) => `x + ${r[1] === 1 ? '' : r[1]}y + ${r[2] === 1 ? '' : r[2]}z = ${b}`;
    return X(`The system<br>${eq(r1, b1)}<br>${eq(r2, b2)}<br>x + ${r2[1] === 1 ? '' : r2[1]}y + λz = μ<br>${ask} when`, O[k], O.filter((_, i) => i !== k), `Subtract the second equation from the third: (λ − ${c})z = μ − ${b2}. λ ≠ ${c} gives a unique solution. If λ = ${c}, it reads 0 = μ − ${b2}: no solution when μ ≠ ${b2}, infinitely many when μ = ${b2}. Answer: <b>${O[k]}</b>.`);
  });
  def('a-la', 'xa-cayley', 2, () => {
    let A; do A = Array.from({ length: 2 }, () => [ri(-3, 3), ri(-3, 3)]); while (!det(A));
    const t = A[0][0] + A[1][1], d = det(A), v = R() < .5, i = ri(0, 1), j = ri(0, 1);
    if (v) { const inv = [[A[1][1] / d, -A[0][1] / d], [-A[1][0] / d, A[0][0] / d]]; return NT(`A = ${mat(A)}. Using the Cayley–Hamilton theorem, what is the (${i + 1}, ${j + 1}) entry of A<sup>−1</sup>?`, inv[i][j], `A² − ${t}A + ${d}I = 0, so A<sup>−1</sup> = (${t}I − A)/${d}. The (${i + 1}, ${j + 1}) entry is ${i === j ? `(${t} − ${A[i][j]})/${d}` : `−(${A[i][j]})/${d}`} = <b>${num(inv[i][j], 4)}</b>.`, { dp: Number.isInteger(inv[i][j]) ? 0 : 4, tol: Number.isInteger(inv[i][j]) ? 0 : .0005 }); }
    const A3 = mul(mul(A, A), A);
    return NT(`A = ${mat(A)}. What is the (${i + 1}, ${j + 1}) entry of A³?`, A3[i][j], `Cayley–Hamilton: A² = ${t}A ${sg(-d)}I = ${mat(mul(A, A))}, and A³ = A·A² = ${mat(A3)}. Entry: <b>${A3[i][j]}</b>.`);
  });
  def('a-la', 'xa-det', 1, () => {
    const n = ri(2, 4), a = pick([-3, -2, 2, 3, 4, 5]), k = pick([2, 3, -1, -2]), v = ri(0, 2), val = [k ** n * a, 1 / a, a ** (n - 1)][v];
    return NT(`A is a ${n} × ${n} matrix with det(A) = ${a}. What is ${[`det(${k}A)`, 'det(A<sup>−1</sup>)', 'det(adj A)'][v]}?`, val, `${[`det(kA) = kⁿ det A = (${k})<sup>${n}</sup> × ${a}`, 'det(A<sup>−1</sup>) = 1/det A = 1/' + a, `det(adj A) = (det A)<sup>n−1</sup> = ${a}<sup>${n - 1}</sup>`][v]} = <b>${num(val, 4)}</b>.`, { dp: Number.isInteger(val) ? 0 : 4, tol: Number.isInteger(val) ? 0 : .0005 });
  });

  /* ---------- Calculus of one variable ---------- */
  const wallis = n => { let r = 1; for (let k = n; k > 1; k -= 2) r *= (k - 1) / k; return n % 2 ? r : r * PI / 2; };
  def('a-calc', 'xa-wallis', 1, () => {
    const n = ri(2, 7), v = R() < .5;
    return NT(`What is ∫₀<sup>π/2</sup> ${v ? 'sin' : 'cos'}<sup>${n}</sup>x dx?`, wallis(n), `Wallis' formula: (${Array.from({ length: Math.floor(n / 2) }, (_, i) => `${n - 1 - 2 * i}/${n - 2 * i}`).join(' × ')})${n % 2 ? '' : ' × π/2'} = <b>${num(wallis(n), 4)}</b>.`, { dp: 4, tol: .0005 });
  });
  def('a-calc', 'xa-gamma', 1, () => {
    const v = ri(0, 2), n = ri(2, 5), a = pick([1, 2, 3]), m = ri(1, 4), k = ri(1, 4);
    if (v === 0) return NT(`What is ∫₀<sup>∞</sup> x<sup>${n}</sup>e<sup>−${a === 1 ? '' : a}x</sup> dx?`, F(n) / a ** (n + 1), `Substitute u = ${a === 1 ? '' : a}x: Γ(${n + 1})/${a}<sup>${n + 1}</sup> = ${F(n)}/${a ** (n + 1)} = <b>${num(F(n) / a ** (n + 1), 4)}</b>.`, { dp: Number.isInteger(F(n) / a ** (n + 1)) ? 0 : 4, tol: Number.isInteger(F(n) / a ** (n + 1)) ? 0 : .0005 });
    if (v === 1) { const val = F(m - 1) * F(k - 1) / F(m + k - 1); return NT(`What is the beta function B(${m}, ${k}) = ∫₀¹ x<sup>${m - 1}</sup>(1 − x)<sup>${k - 1}</sup> dx?`, val, `B(m, n) = Γ(m)Γ(n)/Γ(m + n) = ${F(m - 1)} × ${F(k - 1)}/${F(m + k - 1)} = <b>${fr(F(m - 1) * F(k - 1), F(m + k - 1))}</b> ≈ ${num(val, 4)}.`, { dp: 4, tol: .0005 }); }
    const h = pick([[1, Math.sqrt(PI) / 2, '½√π'], [2, 3 * Math.sqrt(PI) / 4, '(3/4)√π'], [3, 15 * Math.sqrt(PI) / 8, '(15/8)√π']]);
    return NT(`What is Γ(${h[0]} + ½)? (Γ(½) = √π)`, h[1], `Γ(x + 1) = xΓ(x): Γ(${h[0]} + ½) = ${h[2]} = <b>${num(h[1], 4)}</b>.`, { dp: 4, tol: .0005 });
  });
  def('a-calc', 'xa-mvt', 2, () => {
    const v = R() < .5, a = ri(0, 3), b = a + ri(1, 4);
    if (v) { const p = ri(-3, 3), c = (a + b) / 2; return NT(`For f(x) = x²${p ? sg(p) + 'x' : ''} on [${a}, ${b}], what is the value of c in the Lagrange mean value theorem?`, c, `f′(c) = 2c${p ? sg(p) : ''} must equal (f(${b}) − f(${a}))/${b - a} = ${a + b}${p ? sg(p) : ''}. So c = ${num(c)}: for any quadratic, c is the midpoint.`, { dp: Number.isInteger(c) ? 0 : 1, tol: 0 }); }
    const c = b / Math.sqrt(3);
    return NT(`For f(x) = x³ on [0, ${b}], what is the value of c in (0, ${b}) given by the Lagrange mean value theorem?`, c, `3c² = (${b}³ − 0)/${b} = ${b * b}, so c = ${b}/√3 = <b>${num(c, 3)}</b>.`, { dp: 3, tol: .002 });
  });
  def('a-calc', 'xa-improper', 2, () => {
    const v = ri(0, 2), p = pick([2, 3, 4]), a = pick([1, 2, 3, 4]);
    const L = [[`∫₁<sup>∞</sup> dx/x<sup>${p}</sup>`, 1 / (p - 1), `[−x<sup>${1 - p}</sup>/${p - 1}]₁<sup>∞</sup> = 1/${p - 1}`], [`∫₀<sup>∞</sup> dx/(x² + ${a * a})`, PI / (2 * a), `(1/${a}) tan<sup>−1</sup>(x/${a}) from 0 to ∞ = π/${2 * a}`], [`∫₀<sup>∞</sup> e<sup>−${a === 1 ? '' : a}x</sup> sin x dx`, 1 / (a * a + 1), `∫₀^∞ e<sup>−ax</sup> sin bx dx = b/(a² + b²) = 1/${a * a + 1}`]][v];
    return NT(`What is ${L[0]}?`, L[1], `${L[2]} = <b>${num(L[1], 4)}</b>.`, { dp: 4, tol: .0005 });
  });

  /* ---------- Several variables ---------- */
  def('a-multi', 'xa-crit', 2, () => {
    let a, b, c, d, x, y; do { a = ri(-3, 3); b = ri(1, 4); c = ri(-8, 8); d = ri(-8, 8); const D = 4 * b - a * a; x = (a * d - 2 * b * c) / D; y = (a * c - 2 * d) / D; } while (4 * b - a * a <= 0 || !Number.isInteger(x) || !Number.isInteger(y));
    const f = (x, y) => x * x + a * x * y + b * y * y + c * x + d * y, m = f(x, y);
    return NT(`What is the minimum value of f(x, y) = x²${a ? sg(a) + 'xy' : ''}${sg(b).replace(/ 1$/, ' ')}y²${c ? sg(c) + 'x' : ''}${d ? sg(d) + 'y' : ''}?`.replace(/\+ 1y²/, '+ y²'), m, `f<sub>x</sub> = 2x${a ? sg(a) + 'y' : ''}${c ? sg(c) : ''} = 0 and f<sub>y</sub> = ${a ? a + 'x + ' : ''}${2 * b}y${d ? sg(d) : ''} = 0 give (${x}, ${y}). rt − s² = 2(${2 * b}) − ${a}² = ${4 * b - a * a} > 0 and r = 2 > 0, so it is a minimum: f(${x}, ${y}) = <b>${m}</b>.`);
  });
  def('a-multi', 'xa-lagr', 2, () => {
    const v = R() < .5, k = ri(4, 20), a = ri(1, 4), b = ri(1, 4), c = ri(2, 12);
    if (v) return NT(`What is the maximum of f = xy subject to x + y = ${k}?`, k * k / 4, `Lagrange: y = λ, x = λ, so x = y = ${num(k / 2)}. Maximum = (${num(k / 2)})² = <b>${num(k * k / 4, 2)}</b>.`, { dp: Number.isInteger(k * k / 4) ? 0 : 2, tol: 0 });
    return NT(`What is the minimum of x² + y² subject to ${a}x + ${b}y = ${c}?`, c * c / (a * a + b * b), `∇(x² + y²) = λ∇(${a}x + ${b}y) gives (x, y) ∝ (${a}, ${b}). The minimum is the squared distance from the origin to the line: ${c}²/(${a}² + ${b}²) = <b>${num(c * c / (a * a + b * b), 4)}</b>.`, { dp: 4, tol: .0005 });
  });
  def('a-multi', 'xa-double', 2, () => {
    const p = ri(0, 3), q = ri(0, 3), v = R() < .5, a = ri(1, 3), b = ri(1, 3);
    const val = v ? a ** (p + 1) * b ** (q + 1) / ((p + 1) * (q + 1)) : 1 / ((q + 1) * (p + q + 2));
    const fx = `${p ? 'x' + (p > 1 ? '<sup>' + p + '</sup>' : '') : ''}${q ? 'y' + (q > 1 ? '<sup>' + q + '</sup>' : '') : ''}` || '1';
    return NT(v ? `What is ∫₀<sup>${b}</sup>∫₀<sup>${a}</sup> ${fx} dx dy?` : `What is the integral of ${fx} over the triangle 0 ≤ y ≤ x ≤ 1?`, val, v ? `The integrand separates: (∫₀<sup>${a}</sup> x<sup>${p}</sup>dx)(∫₀<sup>${b}</sup> y<sup>${q}</sup>dy) = (${a}<sup>${p + 1}</sup>/${p + 1})(${b}<sup>${q + 1}</sup>/${q + 1}) = <b>${num(val, 4)}</b>.` : `∫₀¹ x<sup>${p}</sup> (∫₀<sup>x</sup> y<sup>${q}</sup> dy) dx = ∫₀¹ x<sup>${p + q + 1}</sup>/${q + 1} dx = 1/(${q + 1} × ${p + q + 2}) = <b>${num(val, 4)}</b>.`, { dp: Number.isInteger(val) ? 0 : 4, tol: Number.isInteger(val) ? 0 : .0005 });
  });
  def('a-multi', 'xa-homog', 1, () => {
    const n = ri(2, 5), x = ri(1, 3), y = ri(1, 3), t = [[1, n, 0], [ri(1, 3), n - 1, 1], [ri(1, 3), Math.max(0, n - 2), Math.min(n, 2)]].filter(z => z[1] + z[2] === n), f = (x, y) => t.reduce((s, [c, i, j]) => s + c * x ** i * y ** j, 0), fv = f(x, y);
    const term = ([c, i, j]) => `${c === 1 ? '' : c}${i ? 'x' + (i > 1 ? '<sup>' + i + '</sup>' : '') : ''}${j ? 'y' + (j > 1 ? '<sup>' + j + '</sup>' : '') : ''}`;
    return NT(`f(x, y) = ${t.map(term).join(' + ')}. What is x ∂f/∂x + y ∂f/∂y at (${x}, ${y})?`, n * fv, `f is homogeneous of degree ${n}, so Euler's theorem gives x f<sub>x</sub> + y f<sub>y</sub> = ${n}f. f(${x}, ${y}) = ${fv}, so the value is <b>${n * fv}</b>.`);
  });

  /* ---------- Vector calculus ---------- */
  def('a-vec', 'xa-div', 1, () => {
    const a = ri(1, 4), b = ri(1, 4), c = ri(1, 4), p = [ri(-2, 3), ri(-2, 3), ri(-2, 3)], v = R() < .5;
    if (v) { const val = 2 * a * p[0] + b * p[2] + c * 2 * p[2] * p[1]; return NT(`F = ${a}x² i + ${b}yz j + ${c}y z² k. What is ∇·F at (${p.join(', ')})?`, val, `∇·F = ∂(${a}x²)/∂x + ∂(${b}yz)/∂y + ∂(${c}yz²)/∂z = ${2 * a}x + ${b}z + ${2 * c}yz. At the point: ${2 * a}(${p[0]}) + ${b}(${p[2]}) + ${2 * c}(${p[1]})(${p[2]}) = <b>${val}</b>.`); }
    const val = [p[0] * p[0] * c - 0, 0, 0]; const cz = b * p[2] - a * p[0]; // curl of (a y z, b x z, c x y): (c x - b x, a y - c y, b z - a z)
    const cu = [(c - b) * p[0], (a - c) * p[1], (b - a) * p[2]], k = ri(0, 2);
    return NT(`F = ${a}yz i + ${b}xz j + ${c}xy k. What is the ${'xyz'[k]}-component of ∇×F at (${p.join(', ')})?`, cu[k], `∇×F = (∂F<sub>z</sub>/∂y − ∂F<sub>y</sub>/∂z, ∂F<sub>x</sub>/∂z − ∂F<sub>z</sub>/∂x, ∂F<sub>y</sub>/∂x − ∂F<sub>x</sub>/∂y) = ((${c} − ${b})x, (${a} − ${c})y, (${b} − ${a})z). At the point: <b>${cu[k]}</b>.${a === b && b === c ? ' Here F = ∇(' + a + 'xyz), so it is irrotational.' : ''}`);
  });
  def('a-vec', 'xa-dirder', 1, () => {
    const [u1, u2, u3, n] = pick([[1, 2, 2, 3], [2, 3, 6, 7], [1, 4, 8, 9], [2, 1, 2, 3]]), p = [ri(1, 3), ri(1, 3), ri(1, 3)], a = ri(1, 3), b = ri(1, 3);
    const g = [2 * a * p[0], b * p[2], b * p[1]], dd = (g[0] * u1 + g[1] * u2 + g[2] * u3) / n;
    return NT(`φ = ${a === 1 ? '' : a}x² + ${b === 1 ? '' : b}yz. What is the directional derivative of φ at (${p.join(', ')}) in the direction of (${u1}, ${u2}, ${u3})?`, dd, `∇φ = (${2 * a}x, ${b}z, ${b}y) = (${g.join(', ')}) at the point. The unit direction is (${u1}, ${u2}, ${u3})/${n}. Dot product: (${g[0]}·${u1} + ${g[1]}·${u2} + ${g[2]}·${u3})/${n} = <b>${num(dd, 3)}</b>.`, { dp: 3, tol: .002 });
  });
  def('a-vec', 'xa-gauss', 2, () => {
    const a = ri(1, 4), b = ri(1, 4), c = ri(1, 4), s = R() < .5, R0 = ri(1, 3), L = ri(1, 3), vol = s ? 4 / 3 * PI * R0 ** 3 : L ** 3, val = (a + b + c) * vol;
    return NT(`F = ${a}x i + ${b}y j + ${c}z k. What is the outward flux of F through the ${s ? `sphere of radius ${R0} centred at the origin` : `surface of the cube 0 ≤ x, y, z ≤ ${L}`}?`, val, `Divergence theorem: flux = ∭ ∇·F dV = (${a} + ${b} + ${c}) × volume = ${a + b + c} × ${s ? `(4/3)π(${R0})³` : `${L}³`} = <b>${num(val, 2)}</b>.`, { dp: Number.isInteger(val) ? 0 : 2, tol: Number.isInteger(val) ? 0 : .01 });
  });
  def('a-vec', 'xa-green', 2, () => {
    const a = ri(1, 4), b = ri(1, 4), w = ri(1, 4), h = ri(1, 4), v = R() < .5, val = (a + b) * (v ? w * h : PI * w * w);
    return NT(`What is ∮<sub>C</sub> (−${a === 1 ? '' : a}y dx + ${b === 1 ? '' : b}x dy), where C is ${v ? `the boundary of the rectangle 0 ≤ x ≤ ${w}, 0 ≤ y ≤ ${h}` : `the circle x² + y² = ${w * w}`}, traversed anticlockwise?`, val, `Green's theorem: ∮(P dx + Q dy) = ∬(∂Q/∂x − ∂P/∂y) dA = ∬(${b} + ${a}) dA = ${a + b} × area = ${a + b} × ${v ? w * h : `π(${w})²`} = <b>${num(val, 2)}</b>.`, { dp: Number.isInteger(val) ? 0 : 2, tol: Number.isInteger(val) ? 0 : .01 });
  });

  /* ---------- Complex variables ---------- */
  def('a-cplx', 'xa-harm', 1, () => {
    const a = ri(1, 6), b = ri(-5, 5), v = R() < .5;
    if (v) return NT(`For what value of k is u(x, y) = ${a}x² ${b ? sg(b).trim() + 'xy' : ''} + ky² harmonic (so it can be the real part of an analytic function)?`.replace('  ', ' '), -a, `Harmonic means u<sub>xx</sub> + u<sub>yy</sub> = 0: ${2 * a} + 2k = 0, so k = <b>${-a}</b>.`);
    return NT(`f(z) = u + iv is analytic, with u = x² − y² + ${a}x. What is ∂v/∂y at (x, y) = (${b}, 2)?`, 2 * b + a, `Cauchy–Riemann: v<sub>y</sub> = u<sub>x</sub> = 2x + ${a} = 2(${b}) + ${a} = <b>${2 * b + a}</b>.`);
  });
  def('a-cplx', 'xa-res', 2, () => {
    let p, q, R0; do { p = ri(-3, 3); q = ri(-3, 3); R0 = pick([1.5, 2.5, 3.5]); } while (p === q || Math.abs(Math.abs(p) - R0) < .4 || Math.abs(Math.abs(q) - R0) < .4);
    const rp = 1 / (p - q), rq = 1 / (q - p), ins = [Math.abs(p) < R0 ? rp : 0, Math.abs(q) < R0 ? rq : 0], val = ins[0] + ins[1], term = z => `(z ${z < 0 ? '+ ' + -z : z ? '− ' + z : ''})`.replace('(z )', 'z');
    return NT(`What is (1/2πi) ∮ dz/(${term(p)}${term(q)}) around the circle |z| = ${R0}, anticlockwise?`, val, `Residues: at z = ${p} it is 1/(${p} − ${q}) = ${num(rp, 4)}; at z = ${q} it is ${num(rq, 4)}. Poles inside |z| = ${R0}: ${[Math.abs(p) < R0 ? p : null, Math.abs(q) < R0 ? q : null].filter(z => z !== null).join(' and ') || 'none'}. The integral divided by 2πi is the sum of residues inside: <b>${num(val, 4)}</b>.`, { dp: Number.isInteger(val) ? 0 : 4, tol: Number.isInteger(val) ? 0 : .0005 });
  });
  def('a-cplx', 'xa-cif', 2, () => {
    const a = ri(-2, 2) || 1, n = ri(0, 2), c = ri(1, 3), poly = z => z ** 3 + c * z, d = [z => poly(z), z => 3 * z * z + c, z => 6 * z][n], val = d(a) / F(n);
    return NT(`What is (1/2πi) ∮ (z³ + ${c}z)/(z ${a < 0 ? '+ ' + -a : '− ' + a})${n ? '<sup>' + (n + 1) + '</sup>' : ''} dz around |z| = 3, anticlockwise?`, val, `Cauchy's integral formula: (1/2πi)∮ f(z)/(z − a)<sup>n+1</sup> dz = f<sup>(n)</sup>(a)/n!. Here f = z³ + ${c}z, n = ${n}, a = ${a}: ${['f(a)', "f′(a) = 3a² + " + c, "f″(a)/2 = 6a/2"][n]} = <b>${num(val, 2)}</b>.`, { dp: Number.isInteger(val) ? 0 : 2, tol: Number.isInteger(val) ? 0 : .01 });
  });

  /* ---------- ODEs ---------- */
  def('a-ode', 'xa-const', 2, () => {
    let r1, r2; do { r1 = ri(-3, 2); r2 = ri(-3, 2); } while (r1 === r2);
    const y0 = ri(0, 3), y1 = ri(-2, 4), B = (y1 - r1 * y0) / (r2 - r1), A = y0 - B, x = pick([.5, 1]), val = A * Math.exp(r1 * x) + B * Math.exp(r2 * x), p = -(r1 + r2), q = r1 * r2;
    return NT(`y″${p ? sg(p) + 'y′' : ''}${q ? sg(q) + 'y' : ''} = 0 with y(0) = ${y0} and y′(0) = ${y1}. What is y(${x})?`, val, `Characteristic equation m²${p ? sg(p) + 'm' : ''}${q ? sg(q) : ''} = 0 has roots ${r1} and ${r2}, so y = Ae<sup>${r1}x</sup> + Be<sup>${r2}x</sup>. The initial conditions give A + B = ${y0} and ${r1}A + ${r2}B = ${y1}, so A = ${num(A, 4)}, B = ${num(B, 4)}. y(${x}) = <b>${num(val, 3)}</b>.`, { dp: 3, tol: .002 });
  });
  def('a-ode', 'xa-first', 1, () => {
    const v = R() < .5, k = pick([.1, .2, .5, -.1, -.2]), y0 = ri(2, 9), t = ri(1, 5);
    if (v) return NT(`dy/dt = ${k}y with y(0) = ${y0}. What is y(${t})?`, y0 * Math.exp(k * t), `Separate variables: y = y₀e<sup>kt</sup> = ${y0}e<sup>${num(k * t, 2)}</sup> = <b>${num(y0 * Math.exp(k * t), 3)}</b>.`, { dp: 3, tol: .002 });
    const a = ri(1, 4), b = ri(2, 12);
    return NT(`For dy/dx + ${a}y = ${b} with y(0) = 0, what is the limiting value of y as x → ∞?`, b / a, `Integrating factor e<sup>${a}x</sup> gives y = ${fr(b, a)}(1 − e<sup>−${a}x</sup>), which tends to <b>${num(b / a, 3)}</b>.`, { dp: Number.isInteger(b / a) ? 0 : 3, tol: Number.isInteger(b / a) ? 0 : .002 });
  });
  def('a-ode', 'xa-euler', 2, () => {
    let m1, m2; do { m1 = ri(-3, 4); m2 = ri(-3, 4); } while (m1 === m2);
    const a = 1 - (m1 + m2), b = m1 * m2, v = R() < .5;
    return NT(`The Cauchy–Euler equation x²y″${a ? sg(a) + 'xy′' : ''}${b ? sg(b) + 'y' : ''} = 0 has solutions y = x<sup>m</sup>. What is the ${v ? 'larger' : 'smaller'} value of m?`, v ? Math.max(m1, m2) : Math.min(m1, m2), `Substitute y = x<sup>m</sup>: m(m − 1)${a ? sg(a) + 'm' : ''}${b ? sg(b) : ''} = 0, i.e. m²${(a - 1) ? sg(a - 1) + 'm' : ''}${b ? sg(b) : ''} = 0, with roots ${m1} and ${m2}. Answer: <b>${v ? Math.max(m1, m2) : Math.min(m1, m2)}</b>.`);
  });
  def('a-ode', 'xa-legendre', 1, () => {
    const n = ri(2, 3), x = pick([.5, -.5, .2, 1, 0]), P = [1, x, (3 * x * x - 1) / 2, (5 * x ** 3 - 3 * x) / 2][n];
    return NT(`What is the Legendre polynomial P<sub>${n}</sub>(${x})?`, P, `${n === 2 ? 'P₂(x) = (3x² − 1)/2' : 'P₃(x) = (5x³ − 3x)/2'}. At x = ${x}: <b>${num(P, 4)}</b>. Note P<sub>n</sub>(1) = 1 for every n.`, { dp: Number.isInteger(P) ? 0 : 4, tol: Number.isInteger(P) ? 0 : .0005 });
  });

  /* ---------- PDEs ---------- */
  const CL = ['Elliptic', 'Parabolic', 'Hyperbolic'];
  def('a-pde', 'xa-class', 1, () => {
    const want = ri(0, 2); let A, B, Cc, D; do { A = ri(-3, 4); B = ri(-4, 4); Cc = ri(-3, 4); D = B * B - 4 * A * Cc; } while (!A || (want === 0 ? D >= 0 : want === 1 ? D !== 0 : D <= 0));
    const t = `${A === 1 ? '' : A === -1 ? '−' : A}u<sub>xx</sub>${B ? sg(B).replace(/ 1$/, ' ') + 'u<sub>xy</sub>' : ''}${Cc ? sg(Cc).replace(/ 1$/, ' ') + 'u<sub>yy</sub>' : ''} = 0`;
    return X(`The PDE ${t} is`, CL[want], CL.filter((_, i) => i !== want).concat(['Not classifiable without boundary conditions']), `For Au<sub>xx</sub> + Bu<sub>xy</sub> + Cu<sub>yy</sub>, look at B² − 4AC = ${B}² − 4(${A})(${Cc}) = ${D}. Negative: elliptic; zero: parabolic; positive: hyperbolic. So it is <b>${CL[want].toLowerCase()}</b>.`);
  });
  def('a-pde', 'xa-heat', 2, () => {
    const L = pick([1, 2, Math.PI]), a = ri(2, 10), k = pick([.1, .2, .5, 1]), t = pick([.1, .5, 1, 2]), Ls = L === Math.PI ? 'π' : '' + L, val = a * Math.exp(-k * (PI / L) ** 2 * t);
    return NT(`u(x, t) satisfies u<sub>t</sub> = ${k}u<sub>xx</sub> on 0 &lt; x &lt; ${Ls} with u(0, t) = u(${Ls}, t) = 0 and u(x, 0) = ${a} sin(${L === Math.PI ? '' : 'π'}x${L === Math.PI ? '' : '/' + L}). What is u at the midpoint x = ${L === Math.PI ? 'π/2' : num(L / 2)} at time t = ${t}?`, val, `Separation of variables: the initial data is a single mode, so u = ${a} sin(${L === Math.PI ? '' : 'π'}x${L === Math.PI ? '' : '/' + L}) e<sup>−${k}(π/${Ls})²t</sup>. At the midpoint the sine is 1: u = ${a}e<sup>−${num(k * (PI / L) ** 2 * t, 4)}</sup> = <b>${num(val, 4)}</b>.`, { dp: 4, tol: .0005 });
  });

  /* ---------- Probability ---------- */
  def('a-prob', 'xa-binom', 1, () => {
    const n = ri(4, 8), p = pick([.5, .2, .3, .4]), k = ri(1, n - 1), a = C(n, k) * p ** k * (1 - p) ** (n - k);
    return NT(`X ~ Binomial(n = ${n}, p = ${p}). What is P(X = ${k})?`, a, `C(${n}, ${k}) × ${p}<sup>${k}</sup> × ${num(1 - p, 1)}<sup>${n - k}</sup> = <b>${num(a, 4)}</b>.`, { dp: 4, tol: .0005 });
  });
  def('a-prob', 'xa-pois', 1, () => {
    const l = pick([1, 2, 3, .5]), k = ri(0, 3), a = Math.exp(-l) * l ** k / F(k);
    return NT(`X is Poisson with mean ${l}. What is P(X = ${k})?`, a, `e<sup>−λ</sup>λ<sup>k</sup>/k! = e<sup>−${l}</sup> × ${l}<sup>${k}</sup>/${k}! = <b>${num(a, 4)}</b>.`, { dp: 4, tol: .0005 });
  });
  def('a-prob', 'xa-bayes', 2, () => {
    const p = pick([1, 2, 5, 10]), s = pick([90, 95, 99]), f = pick([5, 10]), A = s * p, B = f * (100 - p), a = A / (A + B);
    return NT(`${p}% of components from a supplier are defective. A test flags ${s}% of defective components and ${f}% of good ones. A component is flagged. What is the probability that it is defective?`, a, `P(flag) = ${s / 100} × ${p / 100} + ${f / 100} × ${(100 - p) / 100} = ${num((A + B) / 1e4, 4)}. Bayes: ${num(A / 1e4, 4)}/${num((A + B) / 1e4, 4)} = <b>${num(a, 3)}</b>.`, { dp: 3, tol: .002 });
  });
  def('a-prob', 'xa-unif', 1, () => {
    const a = ri(0, 5), b = a + pick([2, 4, 6, 12]), v = R() < .5;
    return NT(`X is uniform on [${a}, ${b}]. What is ${v ? 'Var(X)' : 'E[X²]'}?`, v ? (b - a) ** 2 / 12 : (a * a + a * b + b * b) / 3, v ? `(b − a)²/12 = ${(b - a) ** 2}/12 = <b>${num((b - a) ** 2 / 12, 3)}</b>.` : `E[X²] = (a² + ab + b²)/3 = (${a * a} + ${a * b} + ${b * b})/3 = <b>${num((a * a + a * b + b * b) / 3, 3)}</b>.`, { dp: 3, tol: .002 });
  });

  /* ---------- Numerical methods ---------- */
  def('a-num', 'xa-newton', 2, () => {
    const c = pick([2, 3, 5, 7, 10]), v = R() < .5, x0 = pick([1, 2, 3]); let x = x0; const it = [x0];
    for (let i = 0; i < 2; i++) { x = v ? x - (x * x - c) / (2 * x) : x - (x ** 3 - c) / (3 * x * x); it.push(x); }
    return NT(`Newton–Raphson is applied to f(x) = x${v ? '²' : '³'} − ${c} starting from x₀ = ${x0}. What is x₂?`, x, `x<sub>n+1</sub> = x<sub>n</sub> − f(x<sub>n</sub>)/f′(x<sub>n</sub>) = x<sub>n</sub> − (x<sub>n</sub>${v ? '²' : '³'} − ${c})/(${v ? '2x<sub>n</sub>' : '3x<sub>n</sub>²'}). x₁ = ${num(it[1], 5)}, x₂ = <b>${num(it[2], 4)}</b>. (The root is ${num(v ? Math.sqrt(c) : Math.cbrt(c), 4)}.)`, { dp: 4, tol: .0005 });
  });
  def('a-num', 'xa-bisect', 1, () => {
    const c = pick([2, 3, 5, 7]), lo0 = 1, hi0 = 3, n = ri(2, 4); let lo = lo0, hi = hi0; const st = [];
    for (let i = 0; i < n; i++) { const m = (lo + hi) / 2; st.push(m); if (m * m - c > 0) hi = m; else lo = m; }
    return NT(`The bisection method is applied to f(x) = x² − ${c} on [${lo0}, ${hi0}]. What is the ${n}${['th', 'st', 'nd', 'rd'][n] || 'th'} midpoint computed?`, st[n - 1], `Midpoints: ${st.map(x => num(x, 4)).join(', ')}. Each step keeps the half where f changes sign. Answer: <b>${num(st[n - 1], 4)}</b>.`, { dp: 4, tol: .0001 });
  });
  def('a-num', 'xa-quad', 2, () => {
    const n = pick([2, 4]), simp = R() < .5, fs = pick([['x²', x => x * x], ['x³', x => x ** 3], ['eˣ', Math.exp], ['1/(1 + x)', x => 1 / (1 + x)]]), h = 1 / n, xs = Array.from({ length: n + 1 }, (_, i) => i * h), y = xs.map(fs[1]);
    const val = simp ? h / 3 * (y[0] + y[n] + y.slice(1, n).reduce((s, v, i) => s + (i % 2 ? 2 : 4) * v, 0)) : h / 2 * (y[0] + y[n] + 2 * y.slice(1, n).reduce((s, v) => s + v, 0));
    return NT(`Estimate ∫₀¹ ${fs[0]} dx with the ${simp ? "Simpson's 1/3" : 'trapezoidal'} rule using ${n} equal intervals.`, val, `h = ${num(h, 2)}; f at ${xs.map(x => num(x, 2)).join(', ')} = ${y.map(v => num(v, 4)).join(', ')}. ${simp ? '(h/3)[f₀ + 4(odd) + 2(even) + fₙ]' : '(h/2)[f₀ + 2(inner) + fₙ]'} = <b>${num(val, 4)}</b>.${simp && /x[²³]/.test(fs[0]) ? " Simpson's rule is exact for polynomials up to degree 3." : ''}`, { dp: 4, tol: .0005 });
  });
  def('a-num', 'xa-eulerode', 2, () => {
    const h = pick([.1, .2]), n = ri(2, 3), a = ri(1, 2), y0 = ri(1, 2), v = R() < .5; let x = 0, y = y0; const st = [];
    for (let i = 0; i < n; i++) { if (v) y = y + h * (a * x + y); else { const k1 = a * x + y, k2 = a * (x + h) + (y + h * k1); y = y + h / 2 * (k1 + k2); } x += h; st.push(y); }
    return NT(`For dy/dx = ${a === 1 ? '' : a}x + y with y(0) = ${y0}, use ${v ? "Euler's method" : "Heun's method (modified Euler, RK2)"} with step h = ${h}. What is y(${num(n * h, 1)})?`, y, `${v ? 'y<sub>n+1</sub> = y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>)' : 'y<sub>n+1</sub> = y<sub>n</sub> + (h/2)[f(x<sub>n</sub>, y<sub>n</sub>) + f(x<sub>n+1</sub>, y<sub>n</sub> + h f(x<sub>n</sub>, y<sub>n</sub>))]'}. Steps: ${st.map(v => num(v, 5)).join(', ')}. Answer: <b>${num(y, 4)}</b>.`, { dp: 4, tol: .0005 });
  });
  def('a-num', 'xa-interp', 1, () => {
    const xs = [0, 1, 2], p = [ri(-3, 3), ri(-3, 3), ri(1, 3)], f = x => p[0] + p[1] * x + p[2] * x * x, ys = xs.map(f), x = pick([.5, 1.5, 2.5, 3]);
    return NT(`A quadratic interpolating polynomial passes through (0, ${ys[0]}), (1, ${ys[1]}) and (2, ${ys[2]}). What is its value at x = ${x}?`, f(x), `Three points fix a unique quadratic. Newton's forward differences: Δ = ${ys[1] - ys[0]}, ${ys[2] - ys[1]}; Δ² = ${ys[2] - 2 * ys[1] + ys[0]}. P(x) = ${ys[0]} + ${ys[1] - ys[0]}x + ${(ys[2] - 2 * ys[1] + ys[0]) / 2}x(x − 1). P(${x}) = <b>${num(f(x), 4)}</b>.`, { dp: Number.isInteger(f(x)) ? 0 : 3, tol: Number.isInteger(f(x)) ? 0 : .001 });
  });
})(typeof self !== 'undefined' ? self : this);
