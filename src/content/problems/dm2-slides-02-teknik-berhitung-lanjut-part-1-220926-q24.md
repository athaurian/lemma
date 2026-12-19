---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q24"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 24
question_label: "Slide 61 (1)"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "short-answer"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/02 - Teknik Berhitung Lanjut (Part 1) 220926.pdf (p. 61)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide exercise with the answer left blank, first of three tasks on slide 61. The deck prints no academic year, term, or point weights."
---

## Problem

Bagaimanakah bentuk solusi umum dari RLNK berikut: $x_n = 6x_{n-1} - 9x_{n-2} + 6n^2$

## Hint

Combine the homogeneous solution for the double root $r = 3$ with a polynomial particular solution.

## Solution

Homogeneous part: $r^2 - 6r + 9 = (r-3)^2 = 0$, so $r = 3$ has multiplicity 2 and
$$x_n^{(h)} = (\alpha_0 + \alpha_1n)3^n.$$

Particular part: $f(n) = 6n^2 = 6n^2\cdot 1^n$ and $s = 1$ is not a root, so try $x_n^{(p)} = p_0 + p_1n + p_2n^2$. Substituting into $x_n - 6x_{n-1} + 9x_{n-2} = 6n^2$ gives
$$4p_2n^2 + (4p_1 - 24p_2)n + (4p_0 - 12p_1 + 30p_2) = 6n^2,$$
so $p_2 = \frac{3}{2}$, $p_1 = 9$ and $p_0 = \frac{63}{4}$.

Hence the general solution has the form
$$x_n = (\alpha_0 + \alpha_1n)3^n + \frac{63}{4} + 9n + \frac{3}{2}n^2.$$