---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 3
question_label: "5.2 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q321.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 286)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, find the volume of the solid generated when the indicated region is revolved about the specified axis; slice, approximate, integrate.

The indicated region is the part of the first quadrant bounded by $y = 4-x^2$.

(a) $x$-axis

(b) $y$-axis

## Hint

The region runs from $x = 0$ to $x = 2$. About the $x$-axis use disks of radius $4-x^2$, about the $y$-axis use cylindrical shells of radius $x$ and height $4-x^2$.

## Solution

(a) About the $x$-axis, disks of radius $4-x^2$:
$$V = \pi\int_{0}^{2}(4-x^2)^2\,dx = \pi\left[16x-\frac{8x^3}{3}+\frac{x^5}{5}\right]_{0}^{2} = \pi\left(32-\frac{64}{3}+\frac{32}{5}\right) = \boxed{\frac{256\pi}{15}}\approx 53.6.$$

(b) About the $y$-axis, shells of radius $x$ and height $4-x^2$:
$$V = 2\pi\int_{0}^{2}x(4-x^2)\,dx = 2\pi\left[2x^2-\frac{x^4}{4}\right]_{0}^{2} = 2\pi(8-4) = \boxed{8\pi}\approx 25.1.$$
(As a check, disks in $y$ give $\pi\int_0^4 (4-y)\,dy = 8\pi$.)
