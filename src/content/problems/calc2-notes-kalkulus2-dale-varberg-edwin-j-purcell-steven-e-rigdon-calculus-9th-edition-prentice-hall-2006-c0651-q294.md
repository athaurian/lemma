---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q294"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 294
question_label: "13.1 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q294.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $\displaystyle\iint_{R}(1+x)\,dA$, where $R=\{(x,y):0\le x\le 2,\ 0\le y\le 1\}$. See the hint in Problem 21.

## Hint

The solid is under the plane $z=1+x$ over a $2	imes 1$ rectangle. Its cross-section in the $xz$-plane is a trapezoid with parallel sides $1$ and $3$ and height $2$.

## Solution

The solid is bounded above by $z=1+x$ over the rectangle $R$ of area $2$. The cross-section in the $xz$-plane is a trapezoid with parallel sides $1$ and $3$ and height $2$, of area $\frac{1+3}{2}\cdot 2=4$. With thickness $1$ in the $y$-direction, the volume is
$$\iint_{R}(1+x)\,dA=4\cdot 1=4.$$
Directly,
$$\int_{0}^{1}\int_{0}^{2}(1+x)\,dx\,dy=\int_{0}^{1}4\,dy=4.$$
