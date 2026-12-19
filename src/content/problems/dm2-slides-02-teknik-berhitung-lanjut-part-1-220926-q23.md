---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q23"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 23
question_label: "Contoh"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q23.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 58)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example (Solusi RLNK #3, answer on slides 59-60). The deck prints no academic year, term, or point weights."
  - "Slide 58 prints the typo 'hogemen' for 'homogen'. It does not affect the mathematics."
---

## Problem

Carilah solusi dari relasi rekurensi linier non homogen: $x_n = 2x_{n-1} + 2^n$ untuk $n > 1$ dengan $x_1 = 5$.

## Hint

Here $s = 2$ is already a characteristic root, so the particular trial gains a factor $n$.

## Solution

Tahap 1, homogeneous solution. $r - 2 = 0$, so $r = 2$ with multiplicity $m = 1$ and
$$x_n^{(h)} = \alpha_{1,0}2^n.$$

Tahap 2, particular solution. Since $f(n) = 2^n$ and $s = 2$ is a root, try $x_n^{(p)} = n\cdot 2^n p_0$. Substituting into $0 = x_n - 2x_{n-1} - 2^n$:
$$0 = n2^np_0 - 2(n-1)2^{n-1}p_0 - 2^n = 2^n(p_0 - 1),$$
so $p_0 = 1$ and $x_n^{(p)} = n2^n$.

Tahap 3, general solution. $x_n = \alpha_{1,0}2^n + n2^n$, and from $x_1 = 5$:
$$5 = 2\alpha_{1,0} + 2 \implies \alpha_{1,0} = \frac{3}{2}.$$
Hence
$$x_n = \boxed{\frac{3}{2}\,2^n + n2^n}.$$