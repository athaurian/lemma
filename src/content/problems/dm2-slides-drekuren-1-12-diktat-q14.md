---
id: "dm2-slides-drekuren-1-12-diktat-q14"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 14
question_label: "Contoh 15"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q14.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
  - "Source inconsistency: the recurrence ends with -4x_{n-4}, but the printed characteristic polynomial lambda^4 - 2 lambda^3 + 3 lambda^2 - 2 lambda + 1 corresponds to -x_{n-4}. The worked solution follows the printed polynomial, as transcribed here."
---

## Problem

Tentukan solusi umum untuk relasi rekurensi berikut:

$$x_n = 2x_{n-1} - 3x_{n-2} + 2x_{n-3} - 4x_{n-4} \quad \text{untuk } n \ge 4 \qquad (\ast)$$

## Hint

Factor the characteristic polynomial. Each complex root appears twice, so each pair of conjugate roots contributes a factor linear in $n$.

## Solution

The characteristic equation of $(\ast)$ is

$$\lambda^4 - 2\lambda^3 + 3\lambda^2 - 2\lambda + 1 = 0. \qquad (\ast\ast)$$

Factoring the left-hand side,

$$\lambda^4 - 2\lambda^3 + 3\lambda^2 - 2\lambda + 1 = \left(\lambda - \frac{1+i\sqrt{3}}{2}\right)\left(\lambda - \frac{1+i\sqrt{3}}{2}\right)\left(\lambda - \frac{1-i\sqrt{3}}{2}\right)\left(\lambda - \frac{1-i\sqrt{3}}{2}\right),$$

so the characteristic roots are

$$\lambda_1 = \frac{1+i\sqrt{3}}{2} = \cos\frac{\pi}{3} + i\sin\frac{\pi}{3} \quad \text{dengan bilangan pengulangan } m_1 = 2,$$

$$\lambda_2 = \frac{1-i\sqrt{3}}{2} = \cos\frac{\pi}{3} - i\sin\frac{\pi}{3} \quad \text{dengan bilangan pengulangan } m_2 = 2.$$

Therefore the general solution of $(\ast)$ is

$$x_n = (A_1 + A_2 n)\left(\cos\frac{n\pi}{3} + i\sin\frac{n\pi}{3}\right) + (A_3 + A_4 n)\left(\cos\frac{n\pi}{3} - i\sin\frac{n\pi}{3}\right),$$

with the constants determined once initial conditions are given.

Note: the printed recurrence, with the last term $-4x_{n-4}$, would give the characteristic polynomial $\lambda^4 - 2\lambda^3 + 3\lambda^2 - 2\lambda + 4$. The source works with the polynomial $(\ast\ast)$ above, and the solution follows it.
