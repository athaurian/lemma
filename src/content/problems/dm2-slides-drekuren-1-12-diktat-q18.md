---
id: "dm2-slides-drekuren-1-12-diktat-q18"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 18
question_label: "Contoh 19"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q18.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan sebuah solusi partikulir untuk relasi rekurensi berikut:

$$x_n - 4x_{n-1} = 3n\,4^n \quad \text{untuk } n \ge 1 \qquad (\ast)$$

## Hint

The first attempt $t_n = (C_0 + C_1 n)4^n$ fails because $4^n$ solves the homogeneous recurrence. Multiply the trial by $n$.

## Solution

Since $f(n) = 3n\,4^n$, first try

$$t_n = (C_0 + C_1 n)4^n. \qquad (\ast\ast)$$

Substituting $(\ast\ast)$ into $(\ast)$,

$$(C_0 + C_1 n)4^n - 4(C_0 + C_1(n-1))4^{n-1} = 3n\,4^n,$$

which reduces to

$$C_1\,4^n = 3n\,4^n.$$

This cannot be satisfied for constants $C_0, C_1$. So, because $4^n$ is a solution of the homogeneous recurrence, take instead

$$t_n = n^p\,4^n(C_0 + C_1 n) \quad \text{dengan } p \ge 1. \qquad (\ast\ast\ast)$$

Substituting $(\ast\ast\ast)$ into $(\ast)$,

$$n^p 4^n(C_0 + C_1 n) - 4(n-1)^p 4^{n-1}(C_0 + C_1(n-1)) = 3n\,4^n.$$

Try first $p = 1$, then $p = 2$ if that fails. For $p = 1$,

$$n\,4^n(C_0 + C_1 n) - 4(n-1)4^{n-1}(C_0 + C_1(n-1)) = 3n\,4^n,$$

that is

$$(C_0 - C_1)4^n + 2C_1 n\,4^n = 3n\,4^n.$$

This gives two equations in $C_0$ and $C_1$,

$$C_0 - C_1 = 0 \quad \text{and} \quad 2C_1 = 3,$$

which give

$$C_0 = C_1 = \frac{3}{2}.$$

So a particular solution is

$$t_n = \frac{3}{2}n(1+n)4^n.$$
