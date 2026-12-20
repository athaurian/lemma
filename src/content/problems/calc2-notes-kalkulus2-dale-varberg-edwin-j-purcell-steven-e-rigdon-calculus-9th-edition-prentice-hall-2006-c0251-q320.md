---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 2
question_label: "5.2 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q320.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 286)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, find the volume of the solid generated when the indicated region is revolved about the specified axis; slice, approximate, integrate.

(x-axis) The indicated region is bounded by $y = -x^2+4x$, the $y$-axis, $x = 3$, and the $x$-axis.

## Hint

The parabola is positive on $(0,4)$, so on $[0,3]$ the disk radius is $-x^2+4x$.

## Solution

$$V = \pi\int_{0}^{3}(4x-x^2)^2\,dx = \pi\int_{0}^{3}(16x^2-8x^3+x^4)\,dx = \pi\left[\frac{16x^3}{3}-2x^4+\frac{x^5}{5}\right]_{0}^{3} = \pi\left(144-162+\frac{243}{5}\right) = \boxed{\frac{153\pi}{5}}\approx 96.1.$$
