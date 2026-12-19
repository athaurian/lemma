---
id: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926-q25"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Teknik Berhitung Lanjut (Part 1)"
paper_slug: "dm2-slides-02-teknik-berhitung-lanjut-part-1-220926"
question_number: 25
question_label: "Slide 61 (2)"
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
  - "Lecture slide exercise with the answer left blank, second of three tasks on slide 61. The deck prints no academic year, term, or point weights."
---

## Problem

Bagaimanakah bentuk solusi umum dari RLNK berikut: $x_n = 6x_{n-1} - 9x_{n-2} + 3^n$

## Hint

Since $s = 3$ is a double characteristic root, the particular trial is $n^2p_03^n$.

## Solution

Homogeneous part: $(r-3)^2 = 0$, so
$$x_n^{(h)} = (\alpha_0 + \alpha_1n)3^n.$$

Particular part: $f(n) = 3^n$ and $s = 3$ is a root of multiplicity 2, so try $x_n^{(p)} = n^2p_03^n$. Substituting into $x_n - 6x_{n-1} + 9x_{n-2} = 3^n$:
$$p_0\left[n^2\cdot 9 - 6(n-1)^2\cdot 3 + 9(n-2)^2\right]3^{n-2} = 3^n,$$
and the bracket equals $18$. Hence $18p_0 = 9$ and $p_0 = \frac{1}{2}$.

Hence
$$x_n = (\alpha_0 + \alpha_1n)3^n + \frac{1}{2}n^23^n.$$