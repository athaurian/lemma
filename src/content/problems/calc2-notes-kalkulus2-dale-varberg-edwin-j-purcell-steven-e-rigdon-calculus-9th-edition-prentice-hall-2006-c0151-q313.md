---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q313
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus 9e - Problem Set 3.4
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ps34
question_number: 17
question_label: '17'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q313.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 184 / book p. 175)
has_diagram: false
---

## Problem

Find the points $P$ and $Q$ on the curve $y = x^{2}/4$, $0 \le x \le 2\sqrt{3}$, that are closest to and farthest from the point $(0,4)$. Hint: The algebra is simpler if you consider the square of the required distance rather than the distance itself.

## Hint

Minimize and maximize $D(x) = x^{2} + \left(\frac{x^{2}}{4} - 4\right)^{2}$ on $[0, 2\sqrt{3}]$.

## Solution

For a point $(x, x^{2}/4)$ on the curve, the squared distance from $(0,4)$ is

$$D(x) = x^{2} + \left(\frac{x^{2}}{4} - 4\right)^{2}.$$

Let $u = x^{2}$, so $0 \le u \le 12$ and

$$g(u) = u + \left(\frac{u}{4} - 4\right)^{2}, \qquad g'(u) = 1 + \frac{1}{2}\left(\frac{u}{4} - 4\right) = \frac{u}{8} - 1.$$

$g'(u) = 0$ gives $u = 8$. Comparing values:

$$g(0) = 16, \qquad g(8) = 8 + 4 = 12, \qquad g(12) = 12 + 1 = 13.$$

So the closest point has $x^{2} = 8$, that is $x = 2\sqrt{2}$, $y = 2$, and the farthest point has $x = 0$, $y = 0$:

$$\boxed{P = (2\sqrt{2}, 2) \ \text{(closest, distance } 2\sqrt{3}), \qquad Q = (0,0) \ \text{(farthest, distance } 4)}.$$
