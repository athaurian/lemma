---
id: "dm2-slides-drekuren-1-12-diktat-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 10
question_label: "Contoh 11"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan solusi umum untuk relasi rekurensi berikut:

$$4x_n - 20x_{n-1} + 17x_{n-2} - 4x_{n-3} = 0 \quad \text{untuk } n \ge 4.$$

## Hint

Find the roots of the characteristic polynomial $4\lambda^3 - 20\lambda^2 + 17\lambda - 4$ and note the multiplicity of each root.

## Solution

The characteristic equation is

$$4\lambda^3 - 20\lambda^2 + 17\lambda - 4 = 0.$$

Factoring,

$$4\lambda^3 - 20\lambda^2 + 17\lambda - 4 = (2\lambda - 1)(2\lambda - 1)(\lambda - 4) = 0,$$

so the characteristic roots are

$$\lambda_1 = \frac{1}{2} \quad \text{dengan bilangan pengulangan } m_1 = 2, \qquad \lambda_2 = 4 \quad \text{dengan bilangan pengulangan } m_2 = 1.$$

Because $\lambda = \frac{1}{2}$ is a double root and $\lambda = 4$ is simple, the general solution is

$$x_n = (A_1 n + A_2)\left(\frac{1}{2}\right)^n + A_3\,4^n,$$

with $A_1, A_2, A_3$ arbitrary constants.
