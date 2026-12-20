---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q301
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 5
question_label: '5'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q301.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 183 / book p. 174)
has_diagram: false
---

## Problem

Find the points on the parabola $y = x^{2}$ that are closest to the point $(0,5)$. Hint: Minimize the square of the distance between $(x,y)$ and $(0,5)$.

## Hint

Minimize the squared distance $D(x) = x^{2} + (x^{2}-5)^{2}$ instead of the distance itself.

## Solution

A point on the parabola is $(x, x^{2})$. Its squared distance from $(0,5)$ is

$$D(x) = x^{2} + (x^{2}-5)^{2}.$$

Let $u = x^{2} \ge 0$ and set $g(u) = u + (u-5)^{2} = u^{2} - 9u + 25$. Then

$$g'(u) = 2u - 9 = 0 \implies u = \frac{9}{2}.$$

Since $g''(u) = 2 > 0$, this gives the minimum. Thus $x^{2} = \frac{9}{2}$, $x = \pm\frac{3\sqrt{2}}{2}$, and $y = \frac{9}{2}$. The closest points are

$$\boxed{\left(\pm\frac{3\sqrt{2}}{2},\ \frac{9}{2}\right)},$$

at distance $\frac{\sqrt{19}}{2}$.
