---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q135"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.5 - The Mean Value Theorem for Integrals and the Use of Symmetry"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 29
question_label: "4.5 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q135.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 259)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use a graphing calculator to plot the graph of the integrand in Problems 29-32. Then estimate the integral as suggested in the margin note accompanying Theorem B.

$$\int_0^{2\pi}(5+\sin x)^4\,dx$$

## Hint

Estimate the area under the plotted curve, then compare with the exact value: expand $(5+\sin x)^4$ and use $\int_0^{2\pi}\sin^2x\,dx = \pi$, $\int_0^{2\pi}\sin^4x\,dx = \frac{3\pi}{4}$.

## Solution

The graph of $(5+\sin x)^4$ oscillates between $4^4 = 256$ and $6^4 = 1296$ with average height near $5^4 + 6\cdot5^2\cdot\frac12 + \frac{3}{8}\cdot\frac{1}{?}$ - more directly, the rectangle height suggested by eyeballing the plot is about $700$, giving an estimate of roughly $700\cdot2\pi\approx 4400$.

Expanding,
$$(5+\sin x)^4 = 625+500\sin x+150\sin^2x+20\sin^3x+\sin^4x.$$
Over $[0,2\pi]$ the odd powers integrate to $0$, while $\int_0^{2\pi}\sin^2x\,dx = \pi$ and $\int_0^{2\pi}\sin^4x\,dx = \frac{3\pi}{4}$. Hence
$$\int_0^{2\pi}(5+\sin x)^4\,dx = 625(2\pi)+150\pi+\frac{3\pi}{4} = \boxed{\frac{5603\pi}{4}\approx 4400.9}.$$
