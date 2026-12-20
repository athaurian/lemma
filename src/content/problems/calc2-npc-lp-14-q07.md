---
id: "calc2-npc-lp-14-q07"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 7
question_label: "A7"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q07.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{\pi/3}\int_{0}^{z}\int_{0}^{y} \sin(x+y+z)\,dx\,dy\,dz$$

## Hint

Same pattern as A2 with a sine instead of a cosine: integrate in $x$, then $y$, then $z$.

## Solution

Innermost, in $x$:

$$\int_{0}^{y}\sin(x+y+z)\,dx = \Big[-\cos(x+y+z)\Big]_{0}^{y} = \cos(y+z)-\cos(2y+z).$$

Then

$$\int_{0}^{z}\big(\cos(y+z)-\cos(2y+z)\big)\,dy = \Big[\sin(y+z)-\frac{\sin(2y+z)}{2}\Big]_{0}^{z} = \sin 2z-\frac{\sin z}{2}-\frac{\sin 3z}{2}.$$

Finally

$$\int_{0}^{\pi/3}\Big(\sin 2z-\frac{\sin z}{2}-\frac{\sin 3z}{2}\Big)\,dz = \frac{3}{4}-\frac{1}{4}-\frac{1}{3} = \frac{1}{6}.$$

$$\boxed{\frac{1}{6}}$$
