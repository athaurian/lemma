---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q090"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q090.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-30, assume that the shaded region is part of a vertical side of a tank with water ($\delta = 62.4$ pounds per cubic foot) at the level shown. Find the total force exerted by the water against this region.

## Hint

The top edge of the triangle is 3 feet below the surface, and at depth $y$, $3 \le y \le 7$, the width is $\frac{3}{4}(7-y)$.

## Solution

From the figure, the region is a right triangle with a horizontal 3-foot top edge, a vertical 4-foot left edge, and a 5-foot hypotenuse, and its top edge is 3 feet below the water level. At depth $y$, $3 \le y \le 7$, the width shrinks linearly from 3 feet to 0, so

$$w(y) = \frac{3}{4}(7-y).$$

Therefore

$$F = 62.4\int_3^7 \frac{3}{4}(7-y)y\,dy.$$

Substituting $t = y-3$,

$$\int_3^7\frac{3}{4}(7-y)y\,dy = \frac{3}{4}\int_0^4(4-t)(3+t)\,dt = \frac{3}{4}\int_0^4(12+t-t^2)\,dt = \frac{3}{4}\left(48+8-\frac{64}{3}\right) = \frac{3}{4}\cdot\frac{104}{3} = 26.$$

Hence $F = 62.4(26) = 1622.4$ lb.

\boxed{1622.4\ \text{lb}}
