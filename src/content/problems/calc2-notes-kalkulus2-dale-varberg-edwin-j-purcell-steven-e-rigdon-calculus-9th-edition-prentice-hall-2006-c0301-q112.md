---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q112"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q112.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$y = 2x - 4$, $y = 2\sqrt{x}$, $x = 1$

## Hint

The curves $y = 2x - 4$ and $y = 2\sqrt{x}$ meet at $x = 4$. On $[1, 4]$ the square root curve is on top. Integrate the difference for $A$ and $M_y$, and $\frac{1}{2}(y_{\text{top}}^2 - y_{\text{bot}}^2)$ for $M_x$.

## Solution

Solve $2x - 4 = 2\sqrt{x}$: this gives $x - 2 = \sqrt{x}$, so $x^2 - 5x + 4 = 0$ and the relevant root is $x = 4$. On $[1, 4]$ the line is below the square root curve, since at $x = 1$ the values are $-2$ and $2$. The area is

$$A = \int_1^4 \left(2\sqrt{x} - (2x - 4)\right)dx = \left[\frac{4}{3}x^{3/2} - x^2 + 4x\right]_1^4 = \left(\frac{32}{3} - 16 + 16\right) - \left(\frac{4}{3} - 1 + 4\right) = \frac{32}{3} - \frac{13}{3} = \frac{19}{3}.$$

The moment about the $y$-axis is

$$M_y = \int_1^4 x\left(2\sqrt{x} - 2x + 4\right)dx = \int_1^4 \left(2x^{3/2} - 2x^2 + 4x\right)dx = \left[\frac{4}{5}x^{5/2} - \frac{2x^3}{3} + 2x^2\right]_1^4.$$

At $x = 4$ this is $\frac{128}{5} - \frac{128}{3} + 32 = \frac{224}{15}$, and at $x = 1$ it is $\frac{4}{5} - \frac{2}{3} + 2 = \frac{32}{15}$. Hence $M_y = \frac{224}{15} - \frac{32}{15} = \frac{192}{15} = \frac{64}{5}$.

For the moment about the $x$-axis,

$$M_x = \frac{1}{2}\int_1^4 \left(4x - (2x - 4)^2\right)dx = \frac{1}{2}\int_1^4 \left(-4x^2 + 20x - 16\right)dx = \frac{1}{2}\left[-\frac{4x^3}{3} + 10x^2 - 16x\right]_1^4.$$

At $x = 4$: $-\frac{256}{3} + 160 - 64 = \frac{32}{3}$. At $x = 1$: $-\frac{4}{3} + 10 - 16 = -\frac{22}{3}$. So $M_x = \frac{1}{2}\cdot\frac{54}{3} = 9$.

Therefore

$$\bar{x} = \frac{64/5}{19/3} = \frac{192}{95}, \qquad \bar{y} = \frac{9}{19/3} = \frac{27}{19}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(\frac{192}{95}, \frac{27}{19}\right)}$$
