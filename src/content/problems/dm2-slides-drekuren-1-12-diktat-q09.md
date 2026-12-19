---
id: "dm2-slides-drekuren-1-12-diktat-q09"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 9
question_label: "Contoh 10"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q09.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan solusi umum untuk relasi rekurensi berikut:

$$x_n = x_{n-1} + x_{n-2} \quad \text{untuk } n \ge 2 \qquad (\ast)$$

dan tentukan pula solusi yang memenuhi syarat awal

$$x_0 = 0 \text{ dan } x_1 = 1. \qquad (\ast\ast)$$

## Hint

Solve the characteristic equation $\lambda^2 - \lambda - 1 = 0$, then fit the two constants to the initial conditions.

## Solution

The characteristic equation of $(\ast)$ is

$$\lambda^2 - \lambda - 1 = 0,$$

with roots

$$\lambda_1 = \frac{1+\sqrt{5}}{2}, \qquad \lambda_2 = \frac{1-\sqrt{5}}{2},$$

each of multiplicity 1. Hence the general solution is

$$x_n = A_1\left(\frac{1+\sqrt{5}}{2}\right)^n + A_2\left(\frac{1-\sqrt{5}}{2}\right)^n.$$

The solution satisfying $(\ast\ast)$ is found by solving

$$A_1 + A_2 = 0, \qquad A_1\frac{1+\sqrt{5}}{2} + A_2\frac{1-\sqrt{5}}{2} = 1,$$

which gives

$$A_1 = \frac{1}{\sqrt{5}}, \qquad A_2 = -\frac{1}{\sqrt{5}}.$$

So the required solution is

$$x_n = \frac{1}{\sqrt{5}}\left(\frac{1+\sqrt{5}}{2}\right)^n - \frac{1}{\sqrt{5}}\left(\frac{1-\sqrt{5}}{2}\right)^n.$$

Indeed $x_2 = 1$, $x_3 = 2$, and the sequence is the Fibonacci sequence $0, 1, 1, 2, 3, 5, 8, 13, 21, 34, \ldots$
