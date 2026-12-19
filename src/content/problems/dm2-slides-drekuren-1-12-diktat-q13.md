---
id: "dm2-slides-drekuren-1-12-diktat-q13"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi Rekurensi (drekuren 1-12)"
paper_slug: "dm2-slides-drekuren-1-12-diktat"
question_number: 13
question_label: "Contoh 14"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-drekuren-1-12-diktat-q13.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/drekuren_1_12_diktat.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture notes (diktat) filed with the slides. The document prints no academic year or term."
---

## Problem

Tentukan solusi untuk relasi rekurensi berikut:

$$x_n = x_{n-1} - x_{n-2} \quad \text{untuk } n \ge 2 \qquad (\ast)$$

dengan syarat awal

$$x_0 = 0 \text{ dan } x_1 = 1. \qquad (\ast\ast)$$

## Hint

The characteristic roots are complex, $\frac{1 \pm i\sqrt{3}}{2}$, and they are exactly $\cos\frac{\pi}{3} \pm i\sin\frac{\pi}{3}$. Use De Moivre's theorem.

## Solution

The characteristic equation is

$$\lambda^2 - \lambda + 1 = 0,$$

with roots

$$\lambda_1 = \frac{1+i\sqrt{3}}{2} = \cos\frac{\pi}{3} + i\sin\frac{\pi}{3}, \qquad \lambda_2 = \frac{1-i\sqrt{3}}{2} = \cos\frac{\pi}{3} - i\sin\frac{\pi}{3}.$$

So the general solution is

$$x_n = A_1\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right)^n + A_2\left(\cos\frac{\pi}{3} - i\sin\frac{\pi}{3}\right)^n.$$

By De Moivre's theorem $(\cos\alpha + i\sin\alpha)^n = \cos(n\alpha) + i\sin(n\alpha)$, which gives

$$x_n = A_1\left(\cos\frac{n\pi}{3} + i\sin\frac{n\pi}{3}\right) + A_2\left(\cos\frac{n\pi}{3} - i\sin\frac{n\pi}{3}\right).$$

The initial conditions $(\ast\ast)$ give

$$0 = A_1 + A_2 \qquad \text{dan} \qquad 1 = A_1\left(\cos\frac{\pi}{3} + i\sin\frac{\pi}{3}\right) + A_2\left(\cos\frac{\pi}{3} - i\sin\frac{\pi}{3}\right),$$

from which

$$A_1 = -\frac{i\sqrt{3}}{3}, \qquad A_2 = \frac{i\sqrt{3}}{3}.$$

Therefore

$$x_n = -\frac{i\sqrt{3}}{3}\left(\cos\frac{n\pi}{3} + i\sin\frac{n\pi}{3}\right) + \frac{i\sqrt{3}}{3}\left(\cos\frac{n\pi}{3} - i\sin\frac{n\pi}{3}\right) = \frac{2\sqrt{3}}{3}\sin\frac{n\pi}{3}.$$

The sequence is periodic with period 6:

$$0, 1, 1, 0, -1, -1, 0, 1, 1, 0, -1, -1, \ldots$$
