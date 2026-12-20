---
id: "calc2-npc-lp-14-q08"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 8
question_label: "A8"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q08.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{\pi/4}\int_{0}^{2z}\int_{0}^{y} \cos(x+y)\,dx\,dy\,dz$$

## Hint

The inner limits couple $x$ to $y$ and $y$ to $z$, so integrate one variable at a time and keep the bounds symbolic until the last step.

## Solution

Innermost, in $x$:

$$\int_{0}^{y}\cos(x+y)\,dx = \Big[\sin(x+y)\Big]_{0}^{y} = \sin 2y-\sin y.$$

Then

$$\int_{0}^{2z}(\sin 2y-\sin y)\,dy = \Big[-\frac{\cos 2y}{2}+\cos y\Big]_{0}^{2z} = -\frac{\cos 4z}{2}+\cos 2z-\frac{1}{2}.$$

Finally

$$\int_{0}^{\pi/4}\Big(-\frac{\cos 4z}{2}+\cos 2z-\frac{1}{2}\Big)\,dz = 0+\frac{1}{2}-\frac{\pi}{8} = \frac{1}{2}-\frac{\pi}{8}.$$

$$\boxed{\frac{1}{2}-\frac{\pi}{8}}$$
