---
id: "calc2-npc-lp-14-q02"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 2
question_label: "A2"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q02.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{\pi/2}\int_{0}^{z}\int_{0}^{y} \cos(x+y+z)\,dx\,dy\,dz$$

## Hint

Each inner integration is a single cosine or sine, so integrate one variable at a time and simplify after each step.

## Solution

Innermost, in $x$:

$$\int_{0}^{y}\cos(x+y+z)\,dx = \Big[\sin(x+y+z)\Big]_{0}^{y} = \sin(2y+z)-\sin(y+z).$$

Next, in $y$:

$$\int_{0}^{z}\big(\sin(2y+z)-\sin(y+z)\big)\,dy = \Big[-\frac{\cos(2y+z)}{2}+\cos(y+z)\Big]_{0}^{z} = -\frac{\cos 3z}{2}+\cos 2z-\frac{\cos z}{2}.$$

Finally, in $z$:

$$\int_{0}^{\pi/2}\Big(-\frac{\cos 3z}{2}+\cos 2z-\frac{\cos z}{2}\Big)\,dz = \Big[-\frac{\sin 3z}{6}+\frac{\sin 2z}{2}-\frac{\sin z}{2}\Big]_{0}^{\pi/2} = \frac{1}{6}+0-\frac{1}{2} = -\frac{1}{3}.$$

$$\boxed{-\frac{1}{3}}$$
