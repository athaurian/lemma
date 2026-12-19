---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q22"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 22
question_label: "Contoh"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q22.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 54)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Solusi RLNK #2, answer on slides 55-57). The deck prints no academic year, term, or point weights."
---

## Problem

Carilah solusi dari relasi rekurensi linier non homogen: $x_n = 2x_{n-1} + 3n$ untuk $n > 1$ dengan syarat awal $x_1 = 5$.

## Hint

The homogeneous part has root $r = 2$, and the nonhomogeneous term $3n$ suggests the particular trial $p_0 + p_1n$.

## Solution

Tahap 1, homogeneous solution. $x_n - 2x_{n-1} = 0$ gives $r - 2 = 0$, so $r_1 = 2$ and
$$x_n^{(h)} = \alpha_{1,0}2^n.$$

Tahap 2, particular solution. Since $f(n) = 3n$, try $x_n^{(p)} = p_0 + p_1n$. Substituting into $0 = x_n - 2x_{n-1} - 3n$:
$$0 = (p_0 + p_1n) - 2(p_0 + p_1(n-1)) - 3n = (-p_1 - 3)n + (2p_1 - p_0).$$
Matching coefficients gives $p_1 = -3$ and $p_0 = -6$, so $x_n^{(p)} = -3n - 6$.

Tahap 3, general solution. $x_n = \alpha_{1,0}2^n - 3n - 6$, and from $x_1 = 5$:
$$5 = 2\alpha_{1,0} - 9 \implies \alpha_{1,0} = 7.$$
Hence
$$x_n = \boxed{7\cdot 2^n - 3n - 6}.$$