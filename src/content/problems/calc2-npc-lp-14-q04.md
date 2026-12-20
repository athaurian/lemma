---
id: "calc2-npc-lp-14-q04"
course: "calc2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "worksheet"
assessment_title: "Latihan Pekanan 14: Triple Integrals Change of Variables in Multiple Integrals"
paper_slug: "calc2-npc-lp-14"
question_number: 4
question_label: "A4"
points: null
language: "id"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-npc-lp-14-q04.py"
source_files:
  - "npc-guide/semester-2/Kalku2/LP/LP14 - Triple Integrals Change of Variables in Multiple Integrals.pdf (p. 1)"
rubric_files: []
has_diagram: false
---

## Problem

Bagian A. Hitung nilai integral lipat tiga berikut.

$$\int_{0}^{\pi/2}\int_{0}^{z}\int_{0}^{y} \sin(x+y)\,dx\,dy\,dz$$

## Hint

The integrand does not depend on $z$, so the $z$-integral only multiplies the result of the inner two integrals.

## Solution

Innermost, in $x$:

$$\int_{0}^{y}\sin(x+y)\,dx = \Big[-\cos(x+y)\Big]_{0}^{y} = \cos y-\cos 2y.$$

Then

$$\int_{0}^{z}(\cos y-\cos 2y)\,dy = \sin z-\frac{\sin 2z}{2},$$

and

$$\int_{0}^{\pi/2}\Big(\sin z-\frac{\sin 2z}{2}\Big)\,dz = \Big[-\cos z+\frac{\cos 2z}{4}\Big]_{0}^{\pi/2} = \Big(0-\frac{1}{4}\Big)-\Big(-1+\frac{1}{4}\Big) = \frac{1}{2}.$$

$$\boxed{\frac{1}{2}}$$
