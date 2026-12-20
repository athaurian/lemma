---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q319"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 5 Applications of the Integral - Problem Set 5.2 - Volumes of Solids: Slabs, Disks, Washers"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 1
question_label: "5.2 Exercise 1"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q319.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 286)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-4, find the volume of the solid generated when the indicated region is revolved about the specified axis; slice, approximate, integrate.

(x-axis) The indicated region is bounded by $y = x^2+1$, the $y$-axis, $x = 2$, and the $x$-axis.

## Hint

A vertical slice at $x$ is a disk of radius $x^2+1$ and thickness $dx$.

## Solution

Slicing perpendicular to the $x$-axis gives disks of radius $x^2+1$:
$$V = \pi\int_{0}^{2}(x^2+1)^2\,dx = \pi\int_{0}^{2}(x^4+2x^2+1)\,dx = \pi\left[\frac{x^5}{5}+\frac{2x^3}{3}+x\right]_{0}^{2} = \pi\left(\frac{32}{5}+\frac{16}{3}+2\right) = \boxed{\frac{206\pi}{15}}\approx 43.1.$$
