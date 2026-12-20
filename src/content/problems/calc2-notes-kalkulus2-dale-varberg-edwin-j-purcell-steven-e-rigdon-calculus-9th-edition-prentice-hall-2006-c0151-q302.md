---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q302
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 6
question_label: '6'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q302.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Find the points on the parabola $x = 2y^{2}$ that are closest to the point $(10,0)$. Hint: Minimize the square of the distance between $(x,y)$ and $(10,0)$.

## Hint

A point on the parabola is $(2y^{2}, y)$. Minimize its squared distance from $(10,0)$.

## Solution

A point on the curve is $(2y^{2}, y)$. The squared distance from $(10,0)$ is

$$D(y) = (2y^{2}-10)^{2} + y^{2}.$$

Let $u = y^{2} \ge 0$ and set $g(u) = (2u-10)^{2} + u = 4u^{2} - 39u + 100$. Then

$$g'(u) = 8u - 39 = 0 \implies u = \frac{39}{8}.$$

Since $g''(u) = 8 > 0$, this is the minimum. So $y = \pm\sqrt{\frac{39}{8}} = \pm\frac{\sqrt{78}}{4}$ and $x = 2u = \frac{39}{4}$. The closest points are

$$\boxed{\left(\frac{39}{4},\ \pm\frac{\sqrt{78}}{4}\right)},$$

at distance $\frac{\sqrt{79}}{4}$.
