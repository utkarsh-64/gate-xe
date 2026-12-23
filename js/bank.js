/* Hand-written questions.
   MCQ: [marks, question, correct, wrong, wrong, wrong, explanation]
   MSQ: { m, q, ok: [true options], no: [false options], s }   (4 options in total)
   NAT: { m, q, nat: value, dp, tol, s }                                         */
(function (root) {
  const B = {
    /* ---------- XE-A ---------- */
    'a-la': [
      { m: 1, q: 'Which statements about real square matrices are true?', ok: ['The eigenvalues of a real symmetric matrix are real', 'The eigenvalues of a real skew-symmetric matrix are zero or purely imaginary'], no: ['Every orthogonal matrix has determinant +1', 'A matrix with a repeated eigenvalue is never diagonalisable'], s: 'Symmetric: real eigenvalues. Skew-symmetric: 0 or ±iβ. Orthogonal matrices have det ±1 (reflections give −1). The identity has a repeated eigenvalue and is diagonal.' },
      [1, 'If A is a 3 × 3 matrix with eigenvalues 1, 2, 3, then the eigenvalues of A⁻¹ + 2I are', '3, 2.5, 7/3', '1, 0.5, 1/3', '3, 4, 5', '1.5, 2, 2.5', 'A⁻¹ has eigenvalues 1, 1/2, 1/3; adding 2I adds 2 to each: <b>3, 2.5, 7/3</b>.'],
      { m: 2, q: 'For what value of k does the system x + y + z = 3, x + 2y + 3z = 4, x + 4y + kz = 6 have infinitely many solutions?', nat: 7, s: 'R2 − R1: y + 2z = 1. R3 − R1: 3y + (k − 1)z = 3. Subtract 3 × the first: (k − 7)z = 0. For k = 7 this is 0 = 0, so there are infinitely many solutions. (The right-hand sides are consistent: 3 − 3 = 0.)' }
    ],
    'a-calc': [
      [1, 'lim<sub>x→0</sub> (1 − cos x)/x² equals', '1/2', '1', '0', '2', 'cos x = 1 − x²/2 + …, so the limit is <b>1/2</b>.'],
      { m: 1, q: 'Which of these improper integrals converge?', ok: ['∫₁<sup>∞</sup> dx/x²', '∫₀¹ dx/√x'], no: ['∫₁<sup>∞</sup> dx/x', '∫₀¹ dx/x²'], s: '∫₁^∞ x<sup>−p</sup> dx converges for p > 1; ∫₀¹ x<sup>−p</sup> dx converges for p < 1. So 1/x² converges on [1, ∞) and 1/√x on (0, 1]; 1/x diverges on [1, ∞) and 1/x² diverges on (0, 1].' },
      [2, 'f(x) = x³ − 6x² + 9x + 1 on [0, 4]. The global maximum value is', '5', '1', '3', '64', 'f′ = 3(x − 1)(x − 3). f(0) = 1, f(1) = 5, f(3) = 1, f(4) = 5. The maximum is <b>5</b>, at x = 1 and x = 4.']
    ],
    'a-multi': [
      [1, 'For f(x, y) = x² + y² − 2x − 4y + 10, the point (1, 2) is', 'a local (and global) minimum', 'a local maximum', 'a saddle point', 'not a critical point', 'f<sub>x</sub> = 2x − 2, f<sub>y</sub> = 2y − 4 vanish at (1, 2). r = 2, t = 2, s = 0, so rt − s² = 4 > 0 and r > 0: a minimum (f = 5).'],
      { m: 2, q: 'What is the volume of the solid under z = x + y over the square 0 ≤ x ≤ 1, 0 ≤ y ≤ 1?', nat: 1, s: '∫₀¹∫₀¹ (x + y) dx dy = 1/2 + 1/2 = <b>1</b>.' },
      [2, 'At a critical point of f(x, y), f<sub>xx</sub> = 2, f<sub>yy</sub> = 3 and f<sub>xy</sub> = 3. The point is', 'a saddle point', 'a local minimum', 'a local maximum', 'undetermined by the test', 'rt − s² = 2 × 3 − 9 = −3 < 0: a <b>saddle point</b>.']
    ],
    'a-vec': [
      { m: 1, q: 'Which identities hold for every smooth scalar field φ and vector field F?', ok: ['∇ × (∇φ) = 0', '∇ · (∇ × F) = 0'], no: ['∇ · (∇φ) = 0', '∇ × (∇ × F) = 0'], s: 'The curl of a gradient and the divergence of a curl always vanish. ∇·∇φ = ∇²φ, the Laplacian, which is not zero in general. ∇×(∇×F) = ∇(∇·F) − ∇²F.' },
      [1, 'A vector field F is conservative on a simply connected region exactly when', '∇ × F = 0', '∇ · F = 0', 'F is constant', '|F| = 1', 'Irrotational fields on simply connected regions are gradients: F = ∇φ, and line integrals depend only on the end points.'],
      { m: 2, q: 'What is the line integral of F = (2xy, x²) from (0, 0) to (2, 3) along any path?', nat: 12, s: 'F = ∇(x²y), so the integral is x²y at (2, 3) minus at (0, 0) = 4 × 3 = <b>12</b>.' }
    ],
    'a-cplx': [
      { m: 1, q: 'Which functions are analytic everywhere in the complex plane (entire)?', ok: ['e<sup>z</sup>', 'sin z'], no: ['z̄ (the conjugate of z)', '|z|²'], s: 'e<sup>z</sup> and sin z satisfy the Cauchy–Riemann equations everywhere. z̄ = x − iy fails them everywhere; |z|² = x² + y² satisfies them only at z = 0.' },
      [2, 'The residue of f(z) = e<sup>z</sup>/z² at z = 0 is', '1', '0', 'e', '1/2', 'e<sup>z</sup>/z² = 1/z² + 1/z + 1/2 + …; the coefficient of 1/z is <b>1</b>.'],
      [1, 'If f = u + iv is analytic, then u and v', 'are both harmonic', 'are both constant', 'satisfy u<sub>x</sub> = −v<sub>y</sub>', 'have equal gradients', 'Cauchy–Riemann gives u<sub>x</sub> = v<sub>y</sub>, u<sub>y</sub> = −v<sub>x</sub>, and then ∇²u = ∇²v = 0.']
    ],
    'a-ode': [
      [1, 'The general solution of y″ + 4y = 0 is', 'c₁cos 2x + c₂sin 2x', 'c₁e<sup>2x</sup> + c₂e<sup>−2x</sup>', '(c₁ + c₂x)e<sup>2x</sup>', 'c₁cos 4x + c₂sin 4x', 'm² + 4 = 0 gives m = ±2i, so y = c₁cos 2x + c₂sin 2x.'],
      { m: 2, q: 'Which statements are true?', ok: ['y″ + y = sec x is usually solved by variation of parameters', 'The Wronskian of two solutions of y″ + p(x)y′ + q(x)y = 0 is either always zero or never zero on an interval'], no: ['y′ = y² is a linear differential equation', 'x²y″ + xy′ − y = 0 has constant coefficients'], s: 'sec x is not of exponential/polynomial/sinusoid form, so undetermined coefficients fails. Abel\'s formula makes the Wronskian identically zero or never zero. y² makes the equation non-linear. The Cauchy–Euler equation has variable coefficients (x², x).' },
      { m: 1, q: 'What is the Legendre polynomial P₂(x) evaluated at x = 1?', nat: 1, s: 'P<sub>n</sub>(1) = 1 for every n: P₂(1) = (3 − 1)/2 = <b>1</b>.' }
    ],
    'a-pde': [
      [1, 'The one-dimensional heat equation u<sub>t</sub> = αu<sub>xx</sub> is', 'parabolic', 'elliptic', 'hyperbolic', 'first order', 'Write it as αu<sub>xx</sub> − u<sub>t</sub> = 0: A = α, B = 0, C = 0, so B² − 4AC = 0: <b>parabolic</b>. Laplace\'s equation is elliptic and the wave equation hyperbolic.'],
      [2, 'Separating variables u = X(x)T(t) in u<sub>t</sub> = u<sub>xx</sub> with u(0, t) = u(π, t) = 0 gives the allowed values of the separation constant λ (X″ = −λX) as', 'λ = n², n = 1, 2, 3, …', 'λ = n, n = 1, 2, 3, …', 'λ = n²π², n = 0, 1, 2, …', 'any λ > 0', 'X = sin(√λ x) with sin(√λ π) = 0 needs √λ = n, so λ = n².'],
      { m: 2, q: 'Which PDEs are elliptic?', ok: ['u<sub>xx</sub> + u<sub>yy</sub> = 0', 'u<sub>xx</sub> + 2u<sub>yy</sub> = 0'], no: ['u<sub>xx</sub> − u<sub>yy</sub> = 0', 'u<sub>xx</sub> + 2u<sub>xy</sub> + u<sub>yy</sub> = 0'], s: 'B² − 4AC < 0 is elliptic. The first two give −4 and −8. The wave equation gives +4 (hyperbolic). The last gives 4 − 4 = 0 (parabolic).' }
    ],
    'a-prob': [
      [1, 'For a Poisson random variable with mean 4, the variance is', '4', '2', '16', '1/4', 'Poisson: mean = variance = λ = <b>4</b>.'],
      { m: 2, q: 'X ~ N(0, 1). Using Φ(1) = 0.8413, what is P(|X| > 1)?', nat: 0.3174, dp: 4, tol: .0005, s: 'P(|X| > 1) = 2(1 − Φ(1)) = 2 × 0.1587 = <b>0.3174</b>.' },
      [1, 'Two fair dice are thrown. The probability that the sum is 7 is', '1/6', '1/12', '7/36', '5/36', 'Six of the 36 outcomes sum to 7: (1, 6), (2, 5), …, (6, 1). 6/36 = <b>1/6</b>.']
    ],
    'a-num': [
      { m: 2, q: 'Which statements about numerical methods are true?', ok: ['Newton–Raphson converges quadratically near a simple root', "Simpson's 1/3 rule integrates cubic polynomials exactly"], no: ['The bisection method converges quadratically', "Euler's method has local truncation error O(h)"], s: 'Newton–Raphson roughly doubles the correct digits per step near a simple root. Simpson\'s rule is exact up to degree 3. Bisection halves the interval each step (linear convergence). Euler\'s method has local error O(h²) and global error O(h).' },
      [1, 'The trapezoidal rule is exact for', 'polynomials of degree at most 1', 'polynomials of degree at most 2', 'polynomials of degree at most 3', 'all continuous functions', 'Its error term involves f″, which is zero only for linear functions.'],
      [1, 'Newton–Raphson for f(x) = x² − a gives the iteration', 'x<sub>n+1</sub> = (x<sub>n</sub> + a/x<sub>n</sub>)/2', 'x<sub>n+1</sub> = x<sub>n</sub> − a/x<sub>n</sub>', 'x<sub>n+1</sub> = (x<sub>n</sub> + a)/2', 'x<sub>n+1</sub> = 2x<sub>n</sub> − a', 'x − (x² − a)/(2x) = (x² + a)/(2x) = (x + a/x)/2: the Babylonian square-root method.']
    ],

    /* ---------- XE-C ---------- */
    'c-struct': [
      { m: 1, q: 'Which statements about cubic crystal structures are true?', ok: ['FCC and HCP both have a packing factor of about 0.74', 'BCC has a coordination number of 8'], no: ['BCC is close-packed', 'Simple cubic has 2 atoms per unit cell'], s: 'FCC and HCP are the close-packed structures (APF 0.74, CN 12). BCC has APF 0.68 and CN 8. Simple cubic has 1 atom per cell (8 × 1/8).' },
      [1, 'In an FCC crystal, the close-packed planes and directions are', '{111} and ⟨110⟩', '{110} and ⟨111⟩', '{100} and ⟨100⟩', '{111} and ⟨100⟩', 'FCC slip occurs on the four {111} planes in the three ⟨110⟩ directions each: 12 slip systems.'],
      [2, 'In X-ray diffraction from a BCC metal, which reflection does not appear?', '(100)', '(110)', '(200)', '(211)', 'For BCC the structure factor is zero unless h + k + l is even. (100) has an odd sum, so it is absent. The first BCC peaks are (110), (200), (211).']
    ],
    'c-defect': [
      { m: 1, q: 'Which statements about crystal defects are true?', ok: ['A Schottky defect is a pair of cation and anion vacancies', 'For an edge dislocation, the Burgers vector is perpendicular to the dislocation line'], no: ['A Frenkel defect changes the density of the crystal significantly', 'For a screw dislocation, the Burgers vector is perpendicular to the line'], s: 'Schottky: a cation–anion vacancy pair (keeps charge balance; lowers density). Frenkel: an ion moves to an interstitial site, so density barely changes. Edge: b ⟂ line; screw: b ∥ line.' },
      [1, 'Diffusion of carbon in iron is faster than self-diffusion of iron because carbon', 'diffuses interstitially', 'has a larger atomic radius', 'diffuses by the vacancy mechanism', 'forms Fe₃C', 'Small interstitial atoms jump between interstitial sites without waiting for a vacancy, so their activation energy is lower.']
    ],
    'c-phase': [
      [1, 'In the Fe–Fe₃C diagram, the eutectoid reaction at 727 °C is', 'austenite → ferrite + cementite', 'liquid → austenite + cementite', 'liquid + δ-ferrite → austenite', 'ferrite → austenite + cementite', 'γ (0.76 wt% C) → α (0.022 wt% C) + Fe₃C (6.7 wt% C), forming pearlite. The eutectic (1147 °C) is liquid → γ + Fe₃C, called ledeburite.'],
      { m: 2, q: 'Which statements about binary phase diagrams are true?', ok: ['At the eutectic point of a binary system at constant pressure, there are zero degrees of freedom', 'The lever rule gives phase fractions in a two-phase field'], no: ['The lever rule can be used in a single-phase region', 'An isomorphous system has a eutectic point'], s: 'F = C − P + 1 = 2 − 3 + 1 = 0 at a binary eutectic. The lever rule needs a tie line, i.e. two phases. Isomorphous systems have complete solid solubility and no eutectic.' }
    ],
    'c-mech': [
      { m: 2, q: 'Which statements about mechanical behaviour are true?', ok: ['Toughness is the area under the stress–strain curve up to fracture', 'Refining the grain size raises the yield strength'], no: ['True stress is always lower than engineering stress in tension before necking', 'Fatigue failure requires a stress above the yield strength'], s: 'Toughness is energy absorbed per volume. Hall–Petch: σ<sub>y</sub> rises as d<sup>−1/2</sup>. In tension σ<sub>T</sub> = σ(1 + ε) is larger. Fatigue occurs under cyclic stresses well below yield.' },
      [1, 'Creep becomes significant in metals at temperatures above about', '0.4 T<sub>m</sub> (absolute melting temperature)', '0.1 T<sub>m</sub>', '0.9 T<sub>m</sub>', '100 °C for all metals', 'Diffusion-controlled deformation becomes important above roughly 0.3 to 0.5 of the absolute melting temperature.']
    ],
    'c-elec': [
      { m: 1, q: 'Which statements are true?', ok: ['Doping silicon with phosphorus makes it n-type', 'The resistivity of a pure metal increases with temperature'], no: ['The conductivity of an intrinsic semiconductor decreases as temperature rises', 'Diamagnetic materials have a large positive susceptibility'], s: 'P (group V) donates electrons. Metals scatter electrons more as lattice vibrations grow. Intrinsic conductivity rises sharply with temperature. Diamagnets have small negative susceptibility.' },
      [1, 'Ferromagnetic materials lose their ferromagnetism above the', 'Curie temperature', 'Néel temperature', 'Debye temperature', 'glass transition temperature', 'Above the Curie temperature thermal agitation destroys the alignment of magnetic moments, and the material becomes paramagnetic.']
    ],
    'c-types': [
      { m: 2, q: 'Which statements about engineering materials are true?', ok: ['Thermosets do not soften on reheating because they are cross-linked', 'Ceramics are generally strong in compression but weak in tension'], no: ['Galvanised steel is protected because zinc is more noble than iron', 'Polymers above their glass transition temperature are glassy and brittle'], s: 'Cross-links prevent melting. Ceramic flaws open up under tension. Zinc is more active (anodic) than iron and corrodes sacrificially. Above T<sub>g</sub> an amorphous polymer is rubbery; below it, glassy.' },
      [1, 'In galvanic corrosion between two metals in contact, the metal that corrodes is the one that is', 'more anodic (more active) in the galvanic series', 'more noble in the galvanic series', 'larger in area', 'harder', 'The more active metal becomes the anode and dissolves; the more noble one is protected. A small anode next to a large cathode corrodes fastest.'],
      [2, 'Sintering of a ceramic powder compact mainly', 'reduces porosity through diffusion at high temperature, below the melting point', 'melts the powder completely', 'increases porosity', 'happens only at room temperature', 'Atoms diffuse to necks between particles, reducing surface energy and porosity without melting.']
    ],
    'c-qm': [
      [1, 'For a particle in a one-dimensional infinite well, the ground-state energy is proportional to', '1/L²', 'L²', '1/L', 'L', 'Eₙ = n²h²/(8mL²), so E₁ ∝ <b>1/L²</b>: narrower wells have higher energies.'],
      { m: 2, q: 'Which statements are true?', ok: ['An electron and a proton with the same kinetic energy have different de Broglie wavelengths', 'In a 1-D infinite well the energy levels are proportional to n²'], no: ['The photoelectric current depends on the frequency of light, not its intensity', 'A free electron can have only discrete energies'], s: 'λ = h/√(2mE) depends on mass. Eₙ ∝ n². Photoelectric current grows with intensity; the electron energy depends on frequency. Free particles have a continuous spectrum; confinement makes levels discrete.' }
    ],

    /* ---------- XE-D ---------- */
    'd-stat': [
      [1, 'A two-force member in equilibrium carries forces that are', 'equal, opposite and collinear', 'equal and parallel but not collinear', 'perpendicular to the member', 'zero', 'Force balance makes them equal and opposite; moment balance makes them act along the line joining the two points.'],
      { m: 2, q: 'Which statements are true for a plane truss?', ok: ['If two non-collinear members meet at an unloaded joint, both are zero-force members', 'A simple plane truss satisfies m = 2j − 3'], no: ['Truss members carry bending moments', 'Friction at the pins is essential for equilibrium'], s: 'At such a joint, equilibrium in two non-parallel directions forces both members to zero. m = 2j − 3 links members and joints for a statically determinate truss. Ideal truss members are pin-jointed two-force members (axial load only).' }
    ],
    'd-dyn': [
      [1, 'In a perfectly elastic collision, the coefficient of restitution is', '1', '0', '0.5', 'greater than 1', 'e = (relative speed of separation)/(relative speed of approach) = 1 conserves kinetic energy. e = 0 is perfectly plastic.'],
      [2, 'A solid cylinder and a hoop of the same mass and radius are released together on the same incline and roll without slipping. Which reaches the bottom first?', 'The solid cylinder', 'The hoop', 'They arrive together', 'It depends on the mass', 'a = g sin θ/(1 + k²/r²): k²/r² is 1/2 for the cylinder and 1 for the hoop, so the cylinder accelerates faster.']
    ],
    'd-stress': [
      [1, 'For an isotropic linear elastic material, the maximum possible value of Poisson\'s ratio is', '0.5', '1', '0.25', '0.33', 'K = E/(3(1 − 2ν)) must stay positive, so ν < 0.5. ν = 0.5 is the incompressible limit (rubber is close).'],
      { m: 2, q: 'Which statements are true?', ok: ['The hoop stress in a thin cylinder is twice the longitudinal stress', 'Thermal stress in a fully constrained bar does not depend on its length'], no: ['Volumetric strain is zero for ν = 0', 'E = 2G(1 − ν)'], s: 'pd/(2t) versus pd/(4t). σ = EαΔT has no length. Volumetric strain is ε(1 − 2ν) for uniaxial stress, zero only at ν = 0.5. The relation is E = 2G(1 + ν).' }
    ],
    'd-mohr': [
      [1, 'For a state of pure shear τ, the principal stresses are', '+τ and −τ, on planes at 45°', 'τ and 0', '2τ and 0', 'both zero', 'Mohr\'s circle is centred at the origin with radius τ: σ₁,₂ = ±τ on planes at 45° to the shear planes.'],
      { m: 2, q: 'Which statements about failure theories are true?', ok: ['Tresca (maximum shear stress) is more conservative than von Mises for ductile materials', 'The maximum normal stress theory suits brittle materials'], no: ['Von Mises predicts failure under hydrostatic stress', 'Tresca and von Mises always give the same factor of safety'], s: 'The Tresca hexagon lies inside the von Mises ellipse. Brittle materials fail by normal stress. A hydrostatic state has no distortion energy and no shear. The two theories agree only along certain stress paths, such as uniaxial stress.' }
    ],
    'd-beam': [
      [1, 'Along a beam, the slope of the bending moment diagram equals', 'the shear force', 'the load intensity', 'the deflection', 'zero', 'dM/dx = V and dV/dx = −w. The maximum bending moment occurs where the shear force crosses zero.'],
      [2, 'For a rectangular cross-section under a shear force, the maximum shear stress is how many times the average shear stress?', '1.5', '1', '4/3', '2', 'τ = VQ/(Ib) peaks at the neutral axis at 1.5V/A for a rectangle (4/3 for a solid circle).']
    ],
    'd-defl': [
      [1, 'The maximum deflection of a simply supported beam under a central point load P is', 'PL³/(48EI)', 'PL³/(3EI)', '5PL³/(384EI)', 'PL³/(8EI)', 'Standard result: δ<sub>max</sub> = PL³/(48EI) at mid-span. PL³/(3EI) is the cantilever with an end load.'],
      { m: 2, q: 'A cantilever of length L carries a UDL w. What is the ratio of its tip deflection to that of the same cantilever under a single tip load P = wL?', nat: 0.375, dp: 3, tol: .001, s: 'UDL: wL⁴/(8EI). Tip load wL: (wL)L³/(3EI) = wL⁴/(3EI). Ratio = 3/8 = <b>0.375</b>.' }
    ],
    'd-tors': [
      [1, 'For a solid circular shaft under torque, the shear stress', 'varies linearly from zero at the centre to a maximum at the surface', 'is uniform over the section', 'is maximum at the centre', 'varies parabolically', 'τ = Tr/J grows linearly with r.'],
      { m: 2, q: 'A hollow shaft and a solid shaft are made of the same material, with the same length and the same weight. Which statements are true?', ok: ['The hollow shaft can carry a larger torque', 'The hollow shaft is stiffer in torsion'], no: ['The solid shaft has the larger polar moment of inertia', 'Both have the same maximum shear stress for the same torque'], s: 'For the same area, moving material outwards raises J, increasing both strength (∝ J/r) and stiffness (∝ J). So the hollow shaft has the lower shear stress under the same torque.' }
    ],
    'd-buck': [
      [1, 'If the length of an Euler column is doubled (all else equal), its buckling load becomes', 'one quarter', 'one half', 'double', 'four times', 'P<sub>cr</sub> = π²EI/L<sub>e</sub>² ∝ 1/L².'],
      [2, 'The slenderness ratio of a column is defined as', 'effective length/least radius of gyration', 'length/diameter', 'effective length/area', 'moment of inertia/length', 'λ = L<sub>e</sub>/r<sub>min</sub> with r = √(I/A). Euler\'s formula applies to long columns with high slenderness.']
    ],
    'd-vib': [
      [1, 'For an underdamped system, the damping ratio ζ satisfies', '0 < ζ < 1', 'ζ = 1', 'ζ > 1', 'ζ < 0', 'ζ = 1 is critical damping (no oscillation, fastest return); ζ > 1 is overdamped.'],
      { m: 2, q: 'Which statements about single-degree-of-freedom vibration are true?', ok: ['Adding mass lowers the natural frequency', 'Two equal springs in series have half the stiffness of one'], no: ['Damping raises the damped natural frequency above ωₙ', 'The natural frequency depends on the initial displacement'], s: 'ωₙ = √(k/m). Series: 1/k = 1/k₁ + 1/k₂. ω<sub>d</sub> = ωₙ√(1 − ζ²) < ωₙ. For a linear system, the frequency does not depend on amplitude.' }
    ],

    /* ---------- XE-E ---------- */
    'e-basic': [
      { m: 1, q: 'Which are intensive properties?', ok: ['Temperature', 'Specific volume'], no: ['Volume', 'Internal energy'], s: 'Intensive properties do not depend on the amount of matter. Volume and internal energy scale with mass (extensive); dividing by mass gives specific (intensive) properties.' },
      [1, 'Work and heat are', 'path functions (inexact differentials)', 'properties of the system', 'point functions', 'both zero in a cyclic process', 'They depend on the process path. Over a cycle ∮δQ = ∮δW, but neither is zero in general.']
    ],
    'e-first': [
      [1, 'In a free expansion of an ideal gas into a vacuum (insulated, rigid container), the temperature', 'stays the same', 'rises', 'falls', 'depends on γ', 'Q = 0 and W = 0, so ΔU = 0. For an ideal gas U depends only on T, so T is unchanged.'],
      { m: 2, q: 'For an ideal gas, which statements are true?', ok: ['c<sub>p</sub> − c<sub>v</sub> = R', 'In an isothermal process, the heat added equals the work done by the gas'], no: ['In an adiabatic process the temperature is constant', 'Internal energy depends on pressure at constant temperature'], s: 'Mayer\'s relation. Isothermal: ΔU = 0, so Q = W. Adiabatic means Q = 0; the temperature changes. Ideal-gas internal energy depends on T only.' }
    ],
    'e-open': [
      [1, 'In an adiabatic throttling process (for example a valve), which property stays constant?', 'Enthalpy', 'Entropy', 'Pressure', 'Temperature', 'With no work, no heat and negligible kinetic-energy change, the steady-flow energy equation gives h₁ = h₂. Entropy increases.'],
      { m: 2, q: 'Water at 2 kg/s flows through a pump with a pressure rise of 5 MPa. Treating water as incompressible with v = 0.001 m³/kg and the pump as reversible, what is the pump power (kW)?', nat: 10, s: 'w = vΔp = 0.001 × 5000 kPa = 5 kJ/kg. Power = 2 × 5 = <b>10</b> kW.' }
    ],
    'e-second': [
      { m: 2, q: 'Which statements are true?', ok: ['No engine operating between two reservoirs is more efficient than a reversible one', 'The COP of a heat pump equals the COP of the same refrigerator plus 1'], no: ['A heat engine can convert all the heat it receives into work in a cycle', 'Two reversible engines between the same reservoirs can have different efficiencies'], s: 'Carnot\'s theorems. Q<sub>H</sub> = Q<sub>L</sub> + W gives COP<sub>HP</sub> = COP<sub>R</sub> + 1. The Kelvin–Planck statement forbids 100% conversion. All reversible engines between the same reservoirs have the same efficiency.' },
      [1, 'The Clausius inequality states that for any cycle', '∮δQ/T ≤ 0', '∮δQ/T ≥ 0', '∮δQ = 0', '∮dS < 0', 'Equality holds for reversible cycles; irreversible cycles give a strictly negative value.']
    ],
    'e-entropy': [
      [1, 'The entropy of an isolated system', 'never decreases', 'always stays constant', 'always decreases', 'can change either way', 'Increase of entropy principle: ΔS<sub>isolated</sub> ≥ 0, with equality only for reversible processes.'],
      { m: 2, q: 'Which statements are true?', ok: ['A reversible adiabatic process is isentropic', 'Entropy generation is zero only in a reversible process'], no: ['An irreversible adiabatic process is isentropic', 'The entropy of a system cannot decrease'], s: 'ds = δq<sub>rev</sub>/T = 0 for a reversible adiabatic process. An irreversible adiabatic process generates entropy. A system can lose entropy by rejecting heat; only the total (system plus surroundings) cannot decrease.' }
    ],
    'e-exergy': [
      [1, 'The irreversibility of a process equals', 'T₀ times the entropy generated', 'the heat transferred', 'the work done', 'zero for all real processes', 'Gouy–Stodola theorem: I = T₀S<sub>gen</sub>, where T₀ is the environment temperature.'],
      { m: 2, q: 'Which statements about exergy (availability) are true?', ok: ['The exergy of a system in equilibrium with its surroundings (dead state) is zero', 'Heat at a higher temperature has more exergy than the same amount of heat at a lower temperature'], no: ['Exergy is always conserved', 'The exergy of heat Q at temperature T is Q × T₀/T'], s: 'At the dead state no useful work can be extracted. Exergy of heat is Q(1 − T₀/T), which grows with T. Exergy is destroyed by irreversibilities. Q T₀/T is the unavailable part.' }
    ],
    'e-pure': [
      [1, 'At the triple point of a pure substance, the number of degrees of freedom is', '0', '1', '2', '3', 'F = C − P + 2 = 1 − 3 + 2 = 0: pressure and temperature are both fixed.'],
      { m: 2, q: 'Which statements about a pure substance are true?', ok: ['In the wet (two-phase) region, pressure and temperature are not independent', 'At the critical point, h<sub>fg</sub> = 0'], no: ['Quality is defined for superheated vapour', 'Specific volume of saturated liquid is greater than that of saturated vapour at the same pressure (for water below the critical point)'], s: 'During phase change T = T<sub>sat</sub>(p). At the critical point the liquid and vapour become identical, so h<sub>fg</sub> = 0. Quality applies only to two-phase mixtures. v<sub>g</sub> ≫ v<sub>f</sub> below the critical point.' }
    ],
    'e-cycles': [
      [1, 'For the same compression ratio and heat input, the efficiencies of the air-standard cycles are ordered', 'Otto > Dual > Diesel', 'Diesel > Dual > Otto', 'Dual > Otto > Diesel', 'all equal', 'Adding heat at constant volume gives the highest mean temperature of heat addition, so Otto is the most efficient at a given compression ratio.'],
      { m: 2, q: 'Which modifications increase the thermal efficiency of a Rankine cycle?', ok: ['Raising the boiler pressure (same superheat temperature)', 'Lowering the condenser pressure'], no: ['Raising the condenser pressure', 'Removing the superheater'], s: 'Higher boiler pressure raises the mean temperature of heat addition; lower condenser pressure lowers the mean temperature of heat rejection. Higher condenser pressure and less superheat both reduce efficiency (and superheat also prevents wet turbine exhaust).' }
    ],
    'e-refrig': [
      [1, 'In an ideal vapour-compression refrigeration cycle, the expansion of the refrigerant takes place at constant', 'enthalpy', 'entropy', 'temperature', 'pressure', 'The throttle valve is an isenthalpic, irreversible process; that is why the ideal cycle is not fully reversible.'],
      { m: 2, q: 'Which statements about moist air are true?', ok: ['At the dew point temperature, the relative humidity is 100%', 'Sensible heating at constant pressure keeps the specific humidity constant'], no: ['Relative humidity stays constant during sensible heating', 'Adiabatic saturation decreases the specific humidity'], s: 'Cooling to the dew point saturates the air. Sensible heating adds no water, so ω is constant while the relative humidity falls (p<sub>sat</sub> rises). Adiabatic saturation adds water vapour, so ω increases.' }
    ]
  };
  if (typeof module !== 'undefined') module.exports = B; else root.Gen.addBank(B);
})(typeof self !== 'undefined' ? self : this);
