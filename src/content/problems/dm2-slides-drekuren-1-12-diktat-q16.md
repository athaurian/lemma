---
id: "dm2-slides-drekuren-1-12-diktat-q16"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 16
question_label: "Contoh 17"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q16.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan solusi umum untuk relasi rekurensi berikut:

$$x_n - 2x_{n-1} = 6n \quad \text{untuk } n \ge 1 \qquad (\ast)$$

## Hint

Since $f(n) = 6n$ is a polynomial of degree one, try a particular solution $t_n = C_0 + C_1 n$.

## Solution

Since $f(n) = 6n$, take the particular solution

$$t_n = C_0 + C_1 n. \qquad (\ast\ast)$$

Substituting $(\ast\ast)$ into $(\ast)$,

$$(C_0 + C_1 n) - 2(C_0 + C_1(n-1)) = 6n,$$

that is

$$-C_1 n + (2C_1 - C_0) = 6n.$$

Comparing coefficients,

$$-C_1 = 6 \quad \text{and} \quad 2C_1 - C_0 = 0,$$

which gives $C_1 = -6$ and $C_0 = -12$. So the particular solution is

$$t_n = -12 - 6n.$$

The homogeneous recurrence $x_n - 2x_{n-1} = 0$ has characteristic root $\lambda = 2$, so the homogeneous solution is $h_n = A\,2^n$. Therefore the general solution is

$$x_n = A\,2^n - 12 - 6n.$$
