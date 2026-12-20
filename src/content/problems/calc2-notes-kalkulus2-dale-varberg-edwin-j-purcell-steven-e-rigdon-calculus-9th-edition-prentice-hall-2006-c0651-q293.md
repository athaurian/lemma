---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q293"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 293
question_label: "13.1 Exercise 21"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q293.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $\displaystyle\iint_{R}(6-y)\,dA$, where $R=\{(x,y):0\le x\le 1,\ 0\le y\le 1\}$. Hint: This integral represents the volume of a certain solid. Sketch this solid and calculate its volume from elementary principles.

## Hint

The solid is under the plane $z=6-y$ over the unit square, a wedge whose height ranges from $6$ (at $y=0$) to $5$ (at $y=1$).

## Solution

The solid is bounded above by the plane $z=6-y$, below by the unit square $R$, and laterally by the vertical planes over its sides. It is a wedge of constant width $1$ (in $x$) whose cross-section in the $yz$-plane is a trapezoid with parallel sides $6$ and $5$ and height $1$. Its area is $\frac{6+5}{2}\cdot 1=\frac{11}{2}$, so the volume is
$$\iint_{R}(6-y)\,dA=\frac{11}{2}\cdot 1=\frac{11}{2}.$$
Directly,
$$\int_{0}^{1}\int_{0}^{1}(6-y)\,dx\,dy=\int_{0}^{1}(6-y)\,dy=\left[6y-\frac{y^{2}}{2}\right]_{0}^{1}=\frac{11}{2}.$$
