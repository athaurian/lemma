---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q322"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 4
question_label: "5.2 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q322.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 286)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, find the volume of the solid generated when the indicated region is revolved about the specified axis; slice, approximate, integrate.

The indicated region is bounded by $y = 4-2x$ and the coordinate axes.

(a) $x$-axis

(b) $y$-axis

## Hint

The region has vertices $(0,0)$, $(2,0)$, $(0,4)$. For the $x$-axis use disks of radius $4-2x$, for the $y$-axis shells of radius $x$ and height $4-2x$.

## Solution

(a) About the $x$-axis:
$$V = \pi\int_{0}^{2}(4-2x)^2\,dx = \pi\left[-\frac{(4-2x)^3}{6}\right]_{0}^{2} = \boxed{\frac{32\pi}{3}}\approx 33.5.$$

(b) About the $y$-axis, shells:
$$V = 2\pi\int_{0}^{2}x(4-2x)\,dx = 2\pi\left[2x^2-\frac{2x^3}{3}\right]_{0}^{2} = 2\pi\left(8-\frac{16}{3}\right) = \boxed{\frac{16\pi}{3}}\approx 16.8.$$
Check with disks in $y$: $x = \frac{4-y}{2}$ and $\pi\int_0^4 \frac{(4-y)^2}{4}\,dy = \frac{\pi}{4}\cdot\frac{64}{3} = \frac{16\pi}{3}$.
