---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q111"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.6, Problem Set 5.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps56"
question_number: 12
question_label: "12"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q111.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 322)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 8-16, find the centroid of the region bounded by the given curves. Make a sketch and use symmetry where possible.
$y = \frac{1}{2}(x^2 - 10)$, $y = 0$, and between $x = -2$ and $x = 2$

## Hint

On $[-2, 2]$ the curve lies below the $x$-axis, so the region is between $y = 0$ (top) and $y = \frac{1}{2}(x^2 - 10)$ (bottom). The region is symmetric about the $y$-axis.

## Solution

On $[-2, 2]$ the parabola has values between $-5$ and $-3$, so it lies below the $x$-axis and the region is bounded above by $y = 0$ and below by $y = \frac{1}{2}(x^2 - 10)$. By symmetry about the $y$-axis, $\bar{x} = 0$. The area is

$$A = \int_{-2}^2 \left(0 - \frac{x^2 - 10}{2}\right)dx = \int_{-2}^2 \left(5 - \frac{x^2}{2}\right)dx = \left[5x - \frac{x^3}{6}\right]_{-2}^2 = \left(10 - \frac{8}{6}\right) - \left(-10 + \frac{8}{6}\right) = 20 - \frac{16}{6} = \frac{52}{3}.$$

For the moment about the $x$-axis,

$$M_x = \frac{1}{2}\int_{-2}^2 \left(0^2 - \left(\frac{x^2 - 10}{2}\right)^2\right)dx = -\frac{1}{8}\int_{-2}^2 (x^2 - 10)^2\,dx.$$

Since

$$\int_{-2}^2 (x^4 - 20x^2 + 100)\,dx = \frac{64}{5} - 20\cdot\frac{16}{3} + 400 = \frac{4592}{15},$$

we get

$$M_x = -\frac{1}{8}\cdot\frac{4592}{15} = -\frac{574}{15}.$$

Therefore

$$\bar{y} = \frac{M_x}{A} = \frac{-574/15}{52/3} = -\frac{574}{15}\cdot\frac{3}{52} = -\frac{287}{130} \approx -2.208.$$

$$\boxed{(\bar{x}, \bar{y}) = \left(0, -\frac{287}{130}\right)}$$
