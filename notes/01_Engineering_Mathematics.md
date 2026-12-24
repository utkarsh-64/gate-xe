# XE-A Engineering Mathematics

---

## A.1 Linear algebra

**Rank and linear systems**
- Rank = number of non-zero rows after row reduction = number of independent rows = number of independent columns.
- For Ax = b with n unknowns: no solution if rank A ≠ rank [A | b]; a unique solution if both ranks equal n; infinitely many (n − r free variables) if both equal r < n.
- A homogeneous system Ax = 0 has a non-trivial solution exactly when rank A < n, i.e. det A = 0 for a square matrix.

**Determinants**
- det(AB) = det A · det B, det Aᵀ = det A, det A⁻¹ = 1/det A, det(kA) = kⁿ det A (n × n), det(adj A) = (det A)ⁿ⁻¹.
- Swapping two rows changes the sign; adding a multiple of one row to another changes nothing.

**Eigenvalues and eigenvectors** (Av = λv)
- Characteristic equation det(A − λI) = 0. For 2 × 2: λ² − (trace)λ + det = 0.
- Σλ = trace, Πλ = det. A is singular ⇔ 0 is an eigenvalue.
- Aᵏ, A⁻¹ and A + cI have eigenvalues λᵏ, 1/λ, λ + c with the same eigenvectors. Triangular matrices have their diagonal entries as eigenvalues.
- Symmetric: real eigenvalues, orthogonal eigenvectors, always diagonalisable. Skew-symmetric: eigenvalues 0 or purely imaginary. Orthogonal (AᵀA = I): |λ| = 1, det = ±1.
- **Diagonalisation:** A = PDP⁻¹ when A has n independent eigenvectors (always true for distinct eigenvalues).
- **Cayley–Hamilton:** every square matrix satisfies its own characteristic equation. Use it for A⁻¹ and high powers of A.

### Worked examples

**Example 1.** Eigenvalues of A = [[4, 1], [2, 3]].
trace = 7, det = 12 − 2 = 10. λ² − 7λ + 10 = 0 gives **λ = 5 and 2**. For λ = 5: (A − 5I)v = 0 gives −v₁ + v₂ = 0, so v = (1, 1).

**Example 2.** Find A⁻¹ for A = [[2, 1], [1, 1]] with Cayley–Hamilton.
λ² − 3λ + 1 = 0, so A² − 3A + I = 0. Multiply by A⁻¹: A − 3I + A⁻¹ = 0, so **A⁻¹ = 3I − A = [[1, −1], [−1, 2]]**. Check: A·A⁻¹ = I.

**Example 3.** For which k does x + y + z = 3, x + 2y + 3z = 4, x + 4y + kz = 6 have infinitely many solutions?
R₂ − R₁: y + 2z = 1. R₃ − R₁: 3y + (k − 1)z = 3. Subtract 3 × the first: (k − 7)z = 0. So **k = 7** gives 0 = 0 and infinitely many solutions.

---

## A.2 Calculus of one variable

**Limits and continuity**
- Standard limits: sin x/x → 1, (1 − cos x)/x² → 1/2, (eˣ − 1)/x → 1, ln(1 + x)/x → 1, (1 + a/x)ˣ → eᵃ.
- L'Hôpital for 0/0 and ∞/∞: lim f/g = lim f′/g′. For 1^∞ forms: lim f^g = e^(lim g(f − 1)).
- Differentiable ⇒ continuous, but not conversely (|x| at 0).

**Mean value theorems**
- Rolle: f continuous on [a, b], differentiable on (a, b), f(a) = f(b) ⇒ f′(c) = 0 for some c in (a, b).
- Lagrange: f′(c) = (f(b) − f(a))/(b − a). For a quadratic, c is the midpoint.
- Cauchy: f′(c)/g′(c) = (f(b) − f(a))/(g(b) − g(a)).

**Maxima and minima**
- Critical points where f′ = 0; f″ < 0 gives a maximum, f″ > 0 a minimum. On a closed interval, also compare the endpoints.

**Taylor series** f(x) = Σ f⁽ⁿ⁾(a)(x − a)ⁿ/n!; eˣ = 1 + x + x²/2! + …, sin x = x − x³/3! + …, cos x = 1 − x²/2! + …, ln(1 + x) = x − x²/2 + … (−1 < x ≤ 1).

**Definite and improper integrals**

| Result | Value |
|---|---|
| ∫₀^(π/2) sinⁿx dx = ∫₀^(π/2) cosⁿx dx | (n − 1)/n · (n − 3)/(n − 2) · … , times π/2 if n is even (Wallis) |
| Γ(n) = ∫₀^∞ xⁿ⁻¹e⁻ˣ dx | Γ(n + 1) = nΓ(n) = n!, Γ(1/2) = √π |
| ∫₀^∞ xⁿe^(−ax) dx | n!/aⁿ⁺¹ |
| B(m, n) = ∫₀¹ x^(m−1)(1 − x)^(n−1) dx | Γ(m)Γ(n)/Γ(m + n) |
| ∫₁^∞ dx/xᵖ | converges (to 1/(p − 1)) only for p > 1 |
| ∫₀¹ dx/xᵖ | converges (to 1/(1 − p)) only for p < 1 |
| ∫₀^∞ dx/(x² + a²) | π/(2a) |

### Worked examples

**Example 1.** ∫₀^(π/2) sin⁴x dx = (3/4)(1/2)(π/2) = **3π/16 ≈ 0.589**.

**Example 2.** Γ(5/2) = (3/2)(1/2)Γ(1/2) = **(3/4)√π ≈ 1.329**.

**Example 3.** ∫₀^∞ x³e^(−2x) dx = 3!/2⁴ = 6/16 = **0.375**.

**Example 4.** Global maximum of f(x) = x³ − 6x² + 9x + 1 on [0, 4]. f′ = 3(x − 1)(x − 3). f(0) = 1, f(1) = 5, f(3) = 1, f(4) = 5. **Maximum 5** (at x = 1 and x = 4).

---

## A.3 Functions of several variables

- **Partial derivatives** f_x, f_y; mixed partials are equal (f_xy = f_yx) for smooth functions.
- **Total derivative:** if x = x(t), y = y(t), then df/dt = f_x dx/dt + f_y dy/dt.
- **Euler's theorem:** if f is homogeneous of degree n (f(tx, ty) = tⁿf), then x f_x + y f_y = n f.
- **Extrema:** solve f_x = f_y = 0. With r = f_xx, s = f_xy, t = f_yy at the point:
  - rt − s² > 0 and r > 0 → local minimum; rt − s² > 0 and r < 0 → local maximum;
  - rt − s² < 0 → saddle point; rt − s² = 0 → test fails.
- **Lagrange multipliers:** to extremise f subject to g = c, solve ∇f = λ∇g together with g = c.
- **Double and triple integrals:** draw the region first. For a rectangle and a separable integrand, ∬ f(x)g(y) dA = (∫f dx)(∫g dy). Changing the order of integration changes the limits.
- **Applications:** area = ∬ dA, volume under z = f(x, y) = ∬ f dA.

### Worked examples

**Example 1.** Classify the critical points of f = x³ + y³ − 3xy.
f_x = 3x² − 3y = 0, f_y = 3y² − 3x = 0 give (0, 0) and (1, 1).
At (1, 1): r = 6, t = 6, s = −3, rt − s² = 27 > 0 and r > 0, so a **minimum** with f = −1. At (0, 0): rt − s² = −9 < 0, a **saddle point**.

**Example 2.** Maximise xyz subject to x + y + z = 12 (x, y, z > 0).
∇(xyz) = λ∇(x + y + z) gives yz = xz = xy, so x = y = z = 4. **Maximum = 64**.

**Example 3.** ∫₀¹∫₀ˣ (x + y) dy dx = ∫₀¹ (x² + x²/2) dx = ∫₀¹ 1.5x² dx = **0.5**.

---

## A.4 Vector calculus

| Quantity | Formula | Meaning |
|---|---|---|
| Gradient ∇φ | (φ_x, φ_y, φ_z) | direction of fastest increase; normal to level surfaces |
| Directional derivative | ∇φ · û (û a unit vector) | rate of change along û |
| Divergence ∇·F | ∂F₁/∂x + ∂F₂/∂y + ∂F₃/∂z | net outflow per unit volume |
| Curl ∇×F | (∂F₃/∂y − ∂F₂/∂z, ∂F₁/∂z − ∂F₃/∂x, ∂F₂/∂x − ∂F₁/∂y) | local rotation |

- Identities: ∇×(∇φ) = 0 and ∇·(∇×F) = 0. ∇·∇φ = ∇²φ (the Laplacian).
- **Conservative fields:** if ∇×F = 0 on a simply connected region, F = ∇φ and ∫F·dr = φ(end) − φ(start), independent of path.
- **Green's theorem** (plane): ∮_C (P dx + Q dy) = ∬_R (∂Q/∂x − ∂P/∂y) dA, C anticlockwise. Area = ½∮(x dy − y dx).
- **Gauss (divergence) theorem:** ∯_S F·n dS = ∭_V ∇·F dV.
- **Stokes' theorem:** ∮_C F·dr = ∬_S (∇×F)·n dS.

### Worked examples

**Example 1.** Directional derivative of φ = x²y + yz at (1, 2, 3) along (1, 2, 2).
∇φ = (2xy, x² + z, y) = (4, 4, 2). Unit vector (1, 2, 2)/3. Answer (4 + 8 + 4)/3 = **16/3 ≈ 5.333**.

**Example 2.** Flux of F = (x, y, z) out of the sphere of radius R. ∇·F = 3, so flux = 3 × (4/3)πR³ = **4πR³**.

**Example 3.** ∮(−y dx + x dy) around a circle of radius 2 = ∬(1 + 1) dA = 2 × 4π = **8π**.

---

## A.5 Complex variables

- **Analytic functions:** f = u + iv is analytic in a region if it is differentiable there. Then the **Cauchy–Riemann equations** hold: u_x = v_y and u_y = −v_x. Both u and v are harmonic (∇²u = ∇²v = 0).
- Entire functions: polynomials, eᶻ, sin z, cos z. Not analytic anywhere: z̄ (conjugate). |z|² is differentiable only at z = 0.
- **Cauchy's theorem:** if f is analytic inside and on a closed curve C, ∮_C f dz = 0.
- **Cauchy's integral formula:** ∮_C f(z)/(z − a)ⁿ⁺¹ dz = 2πi f⁽ⁿ⁾(a)/n!, for a inside C.
- **Taylor and Laurent series:** around an isolated singularity, f = Σ cₙ(z − a)ⁿ over all integers n. The coefficient c₋₁ is the **residue**.
- **Residues:** simple pole: Res = lim (z − a)f(z) = p(a)/q′(a) for f = p/q. Pole of order m: Res = (1/(m − 1)!) lim d^(m−1)/dz^(m−1) [(z − a)ᵐ f(z)].
- **Residue theorem:** ∮_C f dz = 2πi × (sum of residues of poles **inside** C).

### Worked examples

**Example 1.** f(z) = z² = (x² − y²) + i(2xy). u_x = 2x = v_y and u_y = −2y = −v_x: Cauchy–Riemann holds everywhere, so z² is entire.

**Example 2.** ∮ dz/(z(z − 2)) around |z| = 1. Only z = 0 is inside, with residue 1/(0 − 2) = −1/2. Integral = 2πi(−1/2) = **−πi**. Around |z| = 3 both poles are inside: −1/2 + 1/2 = 0, so the integral is 0.

**Example 3.** Residue of eᶻ/z² at 0: eᶻ/z² = 1/z² + 1/z + 1/2 + …, so the residue is **1**.

---

## A.6 Ordinary differential equations

**First order**
- Separable: g(y) dy = f(x) dx; integrate both sides.
- Linear: y′ + P(x)y = Q(x). Integrating factor IF = e^(∫P dx); then (y · IF)′ = Q · IF.
- Exact: M dx + N dy = 0 with M_y = N_x.

**Second order, constant coefficients** ay″ + by′ + cy = 0: roots of am² + bm + c = 0.

| Roots | General solution |
|---|---|
| real, distinct m₁, m₂ | c₁e^(m₁x) + c₂e^(m₂x) |
| repeated m | (c₁ + c₂x)e^(mx) |
| complex α ± iβ | e^(αx)(c₁ cos βx + c₂ sin βx) |

- Non-homogeneous: y = y_c + y_p. Undetermined coefficients works for polynomial, exponential and sinusoidal forcing; **variation of parameters** works for any forcing, using the Wronskian W = y₁y₂′ − y₂y₁′.
- **Cauchy–Euler equation** x²y″ + axy′ + by = 0: try y = xᵐ, giving m(m − 1) + am + b = 0.
- **Power series and special functions:** Legendre's equation (1 − x²)y″ − 2xy′ + n(n + 1)y = 0 has polynomial solutions P₀ = 1, P₁ = x, P₂ = (3x² − 1)/2, P₃ = (5x³ − 3x)/2, with Pₙ(1) = 1 and ∫₋₁¹ PₘPₙ dx = 0 for m ≠ n. Bessel's equation x²y″ + xy′ + (x² − n²)y = 0 has J₀(0) = 1 and Jₙ(0) = 0 for n ≥ 1.

### Worked examples

**Example 1.** y″ − 3y′ + 2y = 0, y(0) = 0, y′(0) = 1. Roots 1 and 2: y = Aeˣ + Be²ˣ. A + B = 0 and A + 2B = 1 give B = 1, A = −1: **y = e²ˣ − eˣ**.

**Example 2.** x²y″ − 2xy′ + 2y = 0. m(m − 1) − 2m + 2 = m² − 3m + 2 = 0, so m = 1, 2: **y = c₁x + c₂x²**.

**Example 3.** y′ + y/x = x. IF = x, so (xy)′ = x², xy = x³/3 + C, **y = x²/3 + C/x**.

---

## A.7 Partial differential equations

- Second-order linear PDE: A u_xx + B u_xy + C u_yy + (lower order) = 0. Classify with **B² − 4AC**: negative → elliptic, zero → parabolic, positive → hyperbolic.

| Equation | Form | Type |
|---|---|---|
| Laplace | u_xx + u_yy = 0 | elliptic |
| Heat (diffusion) | u_t = α u_xx | parabolic |
| Wave | u_tt = c² u_xx | hyperbolic |

- **Separation of variables:** set u = X(x)T(t). For the heat equation on 0 < x < L with u(0, t) = u(L, t) = 0: X = sin(nπx/L), T = e^(−α(nπ/L)²t), and
  u(x, t) = Σ bₙ sin(nπx/L) e^(−α(nπ/L)²t), where bₙ are the Fourier sine coefficients of the initial temperature.
- Higher modes decay faster (rate ∝ n²), so after a while the first mode dominates.
- **Laplace equation** on a rectangle: separation gives sin and sinh (or cosh) products.

### Worked example

u_t = 0.5u_xx on 0 < x < π, u = 0 at both ends, u(x, 0) = 4 sin x. Single mode n = 1: u = 4 sin x · e^(−0.5t). At x = π/2, t = 2: **u = 4e^(−1) ≈ 1.4715**.

Classify u_xx + 4u_xy + 4u_yy = 0: B² − 4AC = 16 − 16 = 0, **parabolic**.

---

## A.8 Probability and statistics

- Axioms: P(A) ≥ 0, P(S) = 1, additivity for mutually exclusive events. P(A ∪ B) = P(A) + P(B) − P(A ∩ B).
- Conditional probability P(A | B) = P(A ∩ B)/P(B). Independence: P(A ∩ B) = P(A)P(B).
- **Bayes' theorem:** P(Aᵢ | B) = P(B | Aᵢ)P(Aᵢ)/Σⱼ P(B | Aⱼ)P(Aⱼ).

| Distribution | P(X = k) or density | Mean | Variance |
|---|---|---|---|
| Binomial(n, p) | C(n, k)pᵏ(1 − p)ⁿ⁻ᵏ | np | np(1 − p) |
| Poisson(λ) | e^(−λ)λᵏ/k! | λ | λ |
| Uniform(a, b) | 1/(b − a) | (a + b)/2 | (b − a)²/12 |
| Exponential(λ) | λe^(−λx) | 1/λ | 1/λ² |
| Normal(μ, σ²) | standardise z = (x − μ)/σ | μ | σ² |

Useful values: Φ(1) = 0.8413, Φ(1.645) = 0.95, Φ(1.96) = 0.975, Φ(2) = 0.9772.

### Worked examples

**Example 1.** 1% of parts are defective. A test flags 95% of defective parts and 5% of good ones. P(defective | flagged) = 0.0095/(0.0095 + 0.0495) = **0.161**.

**Example 2.** Calls arrive as Poisson with mean 2 per minute. P(no call in a minute) = e^(−2) = **0.1353**; P(at least one) = 0.8647.

---

## A.9 Numerical methods

| Method | Formula | Notes |
|---|---|---|
| Bisection | halve [a, b] keeping the sign change | always converges; linear rate |
| Newton–Raphson | xₙ₊₁ = xₙ − f(xₙ)/f′(xₙ) | quadratic convergence near a simple root |
| Secant | xₙ₊₁ = xₙ − f(xₙ)(xₙ − xₙ₋₁)/(f(xₙ) − f(xₙ₋₁)) | no derivative needed |
| Trapezoidal rule | (h/2)[f₀ + 2(f₁ + … + fₙ₋₁) + fₙ] | exact for straight lines; error O(h²) |
| Simpson's 1/3 rule | (h/3)[f₀ + 4(odd) + 2(even) + fₙ] | n even; exact up to cubics; error O(h⁴) |
| Euler | yₙ₊₁ = yₙ + h f(xₙ, yₙ) | first order |
| Heun (modified Euler, RK2) | yₙ₊₁ = yₙ + (h/2)[f(xₙ, yₙ) + f(xₙ₊₁, yₙ + h f(xₙ, yₙ))] | second order |
| RK4 | weighted average of four slopes | fourth order |
| Lagrange interpolation | P(x) = Σ yᵢ Π_(j≠i) (x − xⱼ)/(xᵢ − xⱼ) | n + 1 points give degree n |

### Worked examples

**Example 1.** Newton–Raphson for √2 (f = x² − 2) from x₀ = 1: x₁ = 1.5, x₂ = 1.41667, x₃ = **1.41422**.

**Example 2.** ∫₀¹ x² dx with h = 0.5. Trapezoidal: 0.25(0 + 2 × 0.25 + 1) = **0.375**. Simpson: (0.5/3)(0 + 4 × 0.25 + 1) = **0.3333**, which is exact.

**Example 3.** Euler's method for y′ = y, y(0) = 1, h = 0.1, two steps: 1.1, then **1.21** (exact e^0.2 = 1.2214).

---

## A.10 Practice questions

1. A 3 × 3 matrix has eigenvalues 1, −1 and 2. What is det(A² + I)?
2. Evaluate ∫₀^(π/2) cos⁵x dx.
3. f(x, y) = x² + y² subject to x + y = 2. What is the minimum value?
4. Is F = (2xy + z, x², x) conservative? If so, find ∫F·dr from (0, 0, 0) to (1, 1, 1).
5. Find the residue of 1/(z² + 1) at z = i.
6. Solve y″ + 4y′ + 4y = 0.
7. Classify 2u_xx + 3u_xy + u_yy = 0.
8. Apply one Newton–Raphson step to f(x) = x³ − 5 from x₀ = 2.

### Answers

1. **20.** λ² + 1 = 2, 2, 5, product 20.
2. **8/15 ≈ 0.533.** Wallis: (4/5)(2/3).
3. **2.** At x = y = 1.
4. **Yes; 2.** F = ∇(x²y + xz), so the integral is (1 + 1) − 0 = 2.
5. **1/(2i) = −i/2.** p/q′ = 1/(2z) at z = i.
6. **y = (c₁ + c₂x)e^(−2x).** Repeated root m = −2.
7. **Hyperbolic.** B² − 4AC = 9 − 8 = 1 > 0.
8. **1.75.** 2 − (8 − 5)/12 = 2 − 0.25.
