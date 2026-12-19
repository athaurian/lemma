---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q21"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 21
question_label: "Contoh"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q21.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 49)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Solusi RLNK #1, answer on slides 50-53). The deck prints no academic year, term, or point weights."
---

## Problem

Carilah solusi dari RLNK $x_n = 2x_{n-1} + 5$ untuk $n > 0$ dengan syarat awal $x_0 = 1$.

## Hint

Solve the homogeneous recurrence first, then find one particular solution for the constant term.

## Solution

Tahap 1, homogeneous solution. $x_n - 2x_{n-1} = 0$ has characteristic equation $r - 2 = 0$, so $r = 2$ and
$$x_n^{(h)} = \alpha_{1,0}2^n.$$

Tahap 2, particular solution. Since $f(n) = 5$, try $x_n^{(p)} = p_0$. Substituting into $x_n - 2x_{n-1} = 5$:
$$p_0 - 2p_0 = 5 \implies p_0 = -5, \qquad x_n^{(p)} = -5.$$

Tahap 3, general solution. $x_n = \alpha_{1,0}2^n - 5$, and from $x_0 = 1$:
$$1 = \alpha_{1,0} - 5 \implies \alpha_{1,0} = 6.$$
Hence
$$x_n = \boxed{6\cdot 2^n - 5}.$$