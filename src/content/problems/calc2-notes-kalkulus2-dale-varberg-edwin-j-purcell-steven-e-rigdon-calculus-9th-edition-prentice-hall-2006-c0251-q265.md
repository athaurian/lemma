---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q265"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Chapter 4 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 22
question_label: "Sample Test 22"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q265.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 272)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Sketch the region under the curve $y = 16 - x^2$ between $x = 0$ and $x = 3$, showing the inscribed polygon corresponding to a regular partition of $[0, 3]$ into $n$ subintervals. Find a formula for the area of this polygon and then find the area under the curve by taking a limit.

## Hint

On $[0,3]$ the curve is decreasing, so the inscribed rectangles have height $f\left(\frac{3i}{n}\right)$ and width $\frac{3}{n}$.

## Solution

Since $y = 16 - x^2$ is decreasing on $[0,3]$, the inscribed polygon consists of right-endpoint rectangles of width $\Delta x = \frac3n$ and height $16 - \left(\frac{3i}{n}\right)^2$:
$$A_n = \sum_{i=1}^{n}\left(16 - \frac{9i^2}{n^2}\right)\frac3n = \frac{3}{n}\left(16n - \frac{9}{n^2}\cdot\frac{n(n+1)(2n+1)}{6}\right) = 48 - \frac{9}{2}\cdot\frac{2n^2 + 3n + 1}{n^2}.$$
Hence
$$A_n = 48 - 9 - \frac{27}{2n} - \frac{9}{2n^2} = 39 - \frac{27}{2n} - \frac{9}{2n^2},$$
and the area under the curve is
$$\lim_{n\to\infty} A_n = \boxed{39},$$
which matches $\int_0^3 (16 - x^2)\,dx = 48 - 9 = 39$. The sketch shows the parabola over $[0,3]$ with $n$ inscribed rectangles under it, the tallest at the left edge ($y = 16$) and the shortest at $x = 3$ ($y = 7$).
