---
id: "dm2-slides-drekuren-1-12-diktat-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 11
question_label: "Contoh 12"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q11.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan solusi untuk relasi rekurensi berikut:

$$x_n = x_{n-1} + x_{n-2} \quad \text{untuk } n \ge 3. \qquad (\ast)$$

dengan syarat awal

$$x_1 = 2 \text{ dan } x_2 = 3. \qquad (\ast\ast)$$

## Hint

The recurrence is the one from the worked example on the Fibonacci relation. Use its general solution and fit the constants to $x_1 = 2$ and $x_2 = 3$.

## Solution

The recurrence $(\ast)$ has the same characteristic equation as the Fibonacci recurrence,

$$\lambda^2 - \lambda - 1 = 0,$$

with roots $\varphi = \frac{1+\sqrt{5}}{2}$ and $\psi = \frac{1-\sqrt{5}}{2}$, so the general solution is

$$x_n = A_1\varphi^n + A_2\psi^n.$$

The initial conditions $(\ast\ast)$ give

$$A_1\varphi + A_2\psi = 2, \qquad A_1\varphi^2 + A_2\psi^2 = 3.$$

Since $\varphi^2 = \varphi + 1$ and $\psi^2 = \psi + 1$, the second equation becomes $(A_1\varphi + A_2\psi) + (A_1 + A_2) = 3$. Using the first equation, $A_1 + A_2 = 1$. From $A_1\varphi + (1 - A_1)\psi = 2$,

$$A_1(\varphi - \psi) = 2 - \psi = \frac{3+\sqrt{5}}{2},$$

and since $\varphi - \psi = \sqrt{5}$,

$$A_1 = \frac{3+\sqrt{5}}{2\sqrt{5}} = \frac{5+3\sqrt{5}}{10}, \qquad A_2 = 1 - A_1 = \frac{5-3\sqrt{5}}{10}.$$

Therefore

$$x_n = \frac{5+3\sqrt{5}}{10}\left(\frac{1+\sqrt{5}}{2}\right)^n + \frac{5-3\sqrt{5}}{10}\left(\frac{1-\sqrt{5}}{2}\right)^n.$$
