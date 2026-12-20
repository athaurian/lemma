---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q321"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 321
question_label: "13.2 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q321.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 17-20, evaluate the indicated double integral over $R$.

18. $\displaystyle\iint_R (x^2+y^2)\,dA$; $R=\{(x,y):-1\le x\le 1,\ 0\le y\le 2\}$

## Hint

Integrate first with respect to $x$ from $-1$ to $1$, using symmetry.

## Solution

On the rectangle,
$$\iint_R (x^2+y^2)\,dA = \int_0^2\int_{-1}^1 (x^2+y^2)\,dx\,dy = \int_0^2 \left(\frac{2}{3}+2y^2\right)dy,$$
since $\int_{-1}^1 x^2\,dx=\frac{2}{3}$ and $\int_{-1}^1 y^2\,dx=2y^2$. Hence
$$\left[\frac{2y}{3}+\frac{2y^3}{3}\right]_0^2 = \frac{4}{3}+\frac{16}{3} = \frac{20}{3}.$$
