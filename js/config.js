/* Site settings: areas, exam dates and mock blueprints ([areas, marks per question, count]) */
var SITE = (function () {
  const areas = [
    { id: 'xa', name: 'Engineering Mathematics (XE-A)' },
    { id: 'xc', name: 'Materials Science (XE-C)' },
    { id: 'xd', name: 'Solid Mechanics (XE-D)' },
    { id: 'xe', name: 'Thermodynamics (XE-E)' }
  ];
  // Topic → numbered section of the notes (see js/articles.js)
  const refs = { 'a-la': 'A.1', 'a-calc': 'A.2', 'a-multi': 'A.3', 'a-vec': 'A.4', 'a-cplx': 'A.5', 'a-ode': 'A.6', 'a-pde': 'A.7', 'a-prob': 'A.8', 'a-num': 'A.9', 'c-struct': 'C.1', 'c-defect': 'C.2', 'c-phase': 'C.3', 'c-mech': 'C.4', 'c-elec': 'C.5', 'c-types': 'C.6', 'c-qm': 'C.7', 'd-stat': 'D.1', 'd-dyn': 'D.2', 'd-stress': 'D.3', 'd-mohr': 'D.4', 'd-beam': 'D.5', 'd-defl': 'D.6', 'd-tors': 'D.7', 'd-buck': 'D.8', 'd-vib': 'D.9', 'e-basic': 'E.1', 'e-first': 'E.2', 'e-open': 'E.3', 'e-second': 'E.4', 'e-entropy': 'E.5', 'e-exergy': 'E.6', 'e-pure': 'E.7', 'e-cycles': 'E.8', 'e-refrig': 'E.9' };
  // XE subject part: XE-A 11 questions (7 × 1 + 4 × 2 = 15 marks) and two sections of 22 (9 × 1 + 13 × 2 = 35 marks): 55 questions, 85 marks
  const sec = a => [[[a], 1, 9], [[a], 2, 13]];
  const mocks = [{ id: 'full', name: 'Full XE subject mock (XE-A + your two sections)', min: 150, parts: S => [[['xa'], 1, 7], [['xa'], 2, 4]].concat(...S.pick.map(sec)) },
    { id: 'sec-xa', area: 'xa', name: 'Engineering Mathematics (XE-A)', min: 27, parts: [[['xa'], 1, 7], [['xa'], 2, 4]] }]
    .concat(['xc', 'xd', 'xe'].map(a => ({ id: 'sec-' + a, area: a, name: areas.find(x => x.id === a).name, min: 63, parts: sec(a) })));
  return {
    key: 'gate-xe-v1', exams: ['2027-02-06', '2027-02-07', '2027-02-13', '2027-02-14', '2027-02-20', '2027-02-21'], areas, mocks, refs,
    pick: { fixed: ['xa'], from: ['xc', 'xd', 'xe'], n: 2, def: ['xd', 'xe'], label: 'Your XE sections', help: 'XE has Engineering Mathematics (XE-A) plus any two optional sections. Tick the two you will answer: the plan, topics, mixed practice and the full mock use only these. You can switch at any time; your progress is kept.' },
    mockIntro: 'The full mock has the 55 subject questions of the XE paper (85 marks): 11 from Engineering Mathematics and 22 from each of your two sections, in 150 minutes. Section tests follow the real section sizes.'
  };
})();
if (typeof module !== 'undefined') module.exports = SITE;
