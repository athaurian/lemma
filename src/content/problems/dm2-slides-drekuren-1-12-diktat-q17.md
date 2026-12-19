---
id: "dm2-slides-drekuren-1-12-diktat-q17"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 17
question_label: "Contoh 18"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q17.py"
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

$$x_n + x_{n-1} = 3n\,4^n \quad \text{untuk } n \ge 1 \qquad (\ast)$$

## Hint

The factor $4^n$ is not a solution of the homogeneous recurrence, so try $t_n = (C_0 + C_1 n)4^n$.

## Solution

Since $f(n) = 3n\,4^n$, take the particular solution

$$t_n = (C_0 + C_1 n)4^n. \qquad (\ast\ast)$$

Substituting $(\ast\ast)$ into $(\ast)$,

$$(C_0 + C_1 n)4^n + (C_0 + C_1(n-1))4^{n-1} = 3n\,4^n,$$

or, dividing by $4^{n-1}$,

$$4(C_0 + C_1 n) + (C_0 + C_1(n-1)) = 12n.$$

Grouping terms,

$$\left(\frac{5}{4}C_0 - \frac{1}{4}C_1\right)4^n + \frac{5}{4}C_1\,n\,4^n = 3n\,4^n.$$

This gives the two equations

$$\frac{5}{4}C_1 = 3, \qquad \frac{5}{4}C_0 - \frac{1}{4}C_1 = 0.$$

Hence

$$C_1 = \frac{12}{5}, \qquad C_0 = \frac{12}{25},$$

and a particular solution is

$$t_n = \left(\frac{12}{25} + \frac{12}{5}n\right)4^n.$$
