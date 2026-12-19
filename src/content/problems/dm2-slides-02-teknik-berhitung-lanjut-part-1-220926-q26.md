---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q26"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 26
question_label: "Slide 61 (3)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q26.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 61)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the answer left blank, third of three tasks on slide 61. The deck prints no academic year, term, or point weights."
---

## Problem

Selesaikanlah RLNK berikut: $x_n = -5x_{n-1} - 6x_{n-2} - 42\cdot 4^n$ dengan syarat awal $x_1 = 56$ dan $x_2 = 278$.

## Hint

Solve $r^2 + 5r + 6 = 0$, then find a particular solution of the form $p_04^n$ and fit the two initial values.

## Solution

Homogeneous part: $r^2 + 5r + 6 = (r+2)(r+3) = 0$, so
$$x_n^{(h)} = \alpha(-2)^n + \beta(-3)^n.$$

Particular part: $s = 4$ is not a root, so try $x_n^{(p)} = p_04^n$. Substituting into $x_n + 5x_{n-1} + 6x_{n-2} = -42\cdot 4^n$ and dividing by $4^{n-2}$:
$$16p_0 + 20p_0 + 6p_0 = -42\cdot 16 \implies 42p_0 = -672 \implies p_0 = -16.$$

So $x_n = \alpha(-2)^n + \beta(-3)^n - 16\cdot 4^n$. The initial conditions give
$$-2\alpha - 3\beta - 64 = 56 \implies -2\alpha - 3\beta = 120,$$
$$4\alpha + 9\beta - 256 = 278 \implies 4\alpha + 9\beta = 534.$$
Solving gives $\alpha = -447$ and $\beta = 258$. Therefore
$$x_n = \boxed{-447(-2)^n + 258(-3)^n - 16\cdot 4^n}.$$