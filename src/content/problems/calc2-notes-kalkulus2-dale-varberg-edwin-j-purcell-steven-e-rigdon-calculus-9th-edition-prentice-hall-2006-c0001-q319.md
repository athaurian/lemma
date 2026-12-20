---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus (9e) - Problem Set 0.5"
paper_slug: "varberg-calculus-9e-ps05"
question_number: 40
question_label: "40"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q319.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 43)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure 13 embedded as a monochrome raster crop of the source page (diagram fallback per dispatch)."
---

## Problem

Let $A(c)$ denote the area of the region bounded from above by the line $y = x + 1$, from the left by the $y$-axis, from below by the $x$-axis, and from the right by the line $x = c$. Such a function is called an **accumulation function**. (See Figure 13.) Find

(a) $A(1)$
(b) $A(2)$
(c) $A(0)$
(d) $A(c)$
(e) Sketch the graph of $A(c)$.
(f) What are the domain and range of $A$?

![Figure 13: the region under the line y = x + 1 from x = 0 to x = c](/diagrams/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0001-q319-fig1-fallback.png)

## Hint

The region is a trapezoid with height $c$ and parallel sides $1$ and $c + 1$, so $A(c)$ is the area $\int_{0}^{c}(x + 1)\,dx$.

## Solution

The region is bounded by $y = x + 1$ above, the $x$-axis below, the $y$-axis on the left, and $x = c$ on the right, with $c \ge 0$. Its area is the integral

$$A(c) = \int_{0}^{c}(x + 1)\,dx = \left[\frac{x^{2}}{2} + x\right]_{0}^{c} = \frac{c^{2}}{2} + c$$

Alternatively, it is a trapezoid with parallel sides $1$ and $c + 1$ and height $c$, whose area is $\frac{c}{2}\left(1 + (c + 1)\right) = \frac{c(c + 2)}{2}$.

- (a) $A(1) = \frac{1}{2} + 1 = \frac{3}{2}$
- (b) $A(2) = \frac{4}{2} + 2 = 4$
- (c) $A(0) = 0$
- (d) $A(c) = \frac{c^{2}}{2} + c = \frac{c(c + 2)}{2}$
(e) Sketch: the parabola $y = \frac{c^{2}}{2} + c$ for $c \ge 0$, starting at the origin, with vertex at $(-1, -\frac{1}{2})$ and passing through $(1, \frac{3}{2})$ and $(2, 4)$. Only the increasing right-hand branch over $c \ge 0$ belongs to the graph.

(f) Domain: $[0, \infty)$, since $c \ge 0$ is a length. Range: $[0, \infty)$, since $A$ is continuous and increasing on its domain.
