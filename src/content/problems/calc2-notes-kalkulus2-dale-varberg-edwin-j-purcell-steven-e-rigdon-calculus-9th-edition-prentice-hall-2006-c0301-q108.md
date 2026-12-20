---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q108"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 9
question_label: "9"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q108.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$y = 2 - x^2$, $y = 0$

## Hint

The region is symmetric about the $y$-axis, so $\bar{x} = 0$. Use $A = \int (2 - x^2)\,dx$ and $M_x = \frac{1}{2}\int (2 - x^2)^2\,dx$ over $[-\sqrt{2}, \sqrt{2}]$.

## Solution

The curve meets the $x$-axis at $x = \pm\sqrt{2}$. The region is symmetric about the $y$-axis, so $\bar{x} = 0$. Its area is

$$A = \int_{-\sqrt{2}}^{\sqrt{2}} (2 - x^2)\,dx = 2\int_0^{\sqrt{2}} (2 - x^2)\,dx = 2\left[2x - \frac{x^3}{3}\right]_0^{\sqrt{2}} = 2\left(2\sqrt{2} - \frac{2\sqrt{2}}{3}\right) = \frac{8\sqrt{2}}{3}.$$

For the moment about the $x$-axis,

$$M_x = \frac{1}{2}\int_{-\sqrt{2}}^{\sqrt{2}} (2 - x^2)^2\,dx = \int_0^{\sqrt{2}} (4 - 4x^2 + x^4)\,dx = 4\sqrt{2} - \frac{8\sqrt{2}}{3} + \frac{4\sqrt{2}}{5} = \frac{32\sqrt{2}}{15}.$$

Therefore

$$\bar{y} = \frac{M_x}{A} = \frac{32\sqrt{2}/15}{8\sqrt{2}/3} = \frac{32}{15}\cdot\frac{3}{8} = \frac{4}{5}.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(0, \frac{4}{5}\right)}$$
