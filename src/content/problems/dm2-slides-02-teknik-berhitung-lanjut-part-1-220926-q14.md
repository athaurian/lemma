---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q14"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 14
question_label: "Slide 36"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q14.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 36)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (answer on slide 37). The deck prints no academic year, term, or point weights."
---

## Problem

Tentukan solusi umum untuk relasi rekurensi berikut ini: $x_n = 3x_{n-1} - 2x_{n-2}$, untuk $n > 1$ dengan $x_0 = 1$ dan $x_1 = 4$.

## Hint

Solve the characteristic equation, write the general solution, then fit the initial conditions.

## Solution

Langkah 1. The recurrence is $x_n - 3x_{n-1} + 2x_{n-2} = 0$, with characteristic equation
$$r^2 - 3r + 2 = 0.$$

Langkah 2. $r^2 - 3r + 2 = (r-2)(r-1) = 0$, so the roots are $r_1 = 2$ with multiplicity $m_1 = 1$ and $r_2 = 1$ with multiplicity $m_2 = 1$.

Langkah 3. The general solution is
$$x_n = \alpha_{1,0}r_1^n + \alpha_{2,0}r_2^n = \alpha_{1,0}2^n + \alpha_{2,0}1^n.$$

Langkah 4. From $x_0 = 1$ and $x_1 = 4$:
$$\alpha_{1,0} + \alpha_{2,0} = 1, \qquad 2\alpha_{1,0} + \alpha_{2,0} = 4.$$
Substitution gives $\alpha_{1,0} = 3$ and $\alpha_{2,0} = -2$, so
$$x_n = 3\cdot 2^n - 2\cdot 1^n = \boxed{3\cdot 2^n - 2}.$$