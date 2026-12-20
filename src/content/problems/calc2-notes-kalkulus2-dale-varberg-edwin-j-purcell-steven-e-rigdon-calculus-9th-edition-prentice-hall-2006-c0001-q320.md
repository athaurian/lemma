---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 41
question_label: "41"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q320.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure 14 embedded as a monochrome raster crop of the source page (diagram fallback per dispatch)."
---

## Problem

Let $B(c)$ denote the area of the region bounded from above by the graph of the curve $y = x(1 - x)$, from below by the $x$-axis, and from the right by the line $x = c$. The domain of $B$ is the interval $[0, 1]$. (See Figure 14.) Given that $B(1) = \frac{1}{6}$,

(a) Find $B(0)$
(b) Find $B\left(\frac{1}{2}\right)$
(c) As best you can, sketch a graph of $B(c)$.

![Figure 14: the region under the parabola y = x(1 - x) from 0 to c](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q320-fig1-fallback.png)

## Hint

Compute $B(c) = \int_{0}^{c}x(1 - x)\,dx$ and use it for both parts.

## Solution

$$B(c) = \int_{0}^{c}(x - x^{2})\,dx = \frac{c^{2}}{2} - \frac{c^{3}}{3}$$

- (a) $B(0) = 0$ (a region of width zero has no area).
- (b) $B\left(\frac{1}{2}\right) = \frac{1}{8} - \frac{1}{24} = \frac{3}{24} - \frac{1}{24} = \frac{1}{12}$.
- (c) Sketch: $B'(c) = c(1 - c) \ge 0$ on $[0, 1]$, so $B$ is increasing from $(0, 0)$ to $\left(1, \frac{1}{6}\right)$. Since $B''(c) = 1 - 2c$, the graph is concave up on $\left(0, \frac{1}{2}\right)$ and concave down on $\left(\frac{1}{2}, 1\right)$, with an inflection point at $\left(\frac{1}{2}, \frac{1}{12}\right)$. As a check, $B(1) = \frac{1}{2} - \frac{1}{3} = \frac{1}{6}$ agrees with the given value.
