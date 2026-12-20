---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q459"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 10 Conics and Polar Coordinates - Problem Set 10.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps104"
question_number: 69
question_label: "10.4 Exercise 69"
points: null
language: "en"
topics:
  - "parametric-and-polar-curves"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 545)"
rubric_files: []
has_diagram: false
---

## Problem

69. Plot Lissajous figures for the following combinations of $a$ and $b$ for $0 \le t \le 2\pi$:
(a) $a = 1$, $b = 2$
(b) $a = 4$, $b = 8$
(c) $a = 5$, $b = 10$
(d) $a = 2$, $b = 3$
(e) $a = 6$, $b = 9$
(f) $a = 12$, $b = 18$

## Hint

Only the reduced ratio $a:b$ determines the shape. When $a$ and $b$ share a common factor $g$, the figure is retraced $g$ times.

## Solution

Write the curves as $x = \cos at$, $y = \sin bt$. The shape depends only on the reduced ratio $a:b$, and when $\gcd(a, b) = g$ the same figure is traced $g$ times during $0 \le t \le 2\pi$.

(a) $a = 1$, $b = 2$: ratio $1:2$. Eliminating $t$ gives $y^2 = 4x^2(1 - x^2)$, a horizontal figure-eight (lemniscate) with two lobes meeting at the origin, touching the vertical borders at $(\pm 1, 0)$ and reaching $y = \pm 1$ at $x = \pm 1/\sqrt{2}$.

(b) $a = 4$, $b = 8$: ratio $1:2$ again with $g = 4$, so the same figure-eight is retraced four times.

(c) $a = 5$, $b = 10$: ratio $1:2$ with $g = 5$, the same figure-eight retraced five times.

(d) $a = 2$, $b = 3$: ratio $2:3$. A single closed curve with two horizontal and three vertical oscillations. It is symmetric about both axes, passes through corners of the square (for example at $t = \frac{\pi}{2}$ the point is $(-1, -1)$), and crosses itself several times, forming a braided knot.

(e) $a = 6$, $b = 9$: ratio $2:3$ with $g = 3$, the same knot from (d) retraced three times.

(f) $a = 12$, $b = 18$: ratio $2:3$ with $g = 6$, the same knot retraced six times.
