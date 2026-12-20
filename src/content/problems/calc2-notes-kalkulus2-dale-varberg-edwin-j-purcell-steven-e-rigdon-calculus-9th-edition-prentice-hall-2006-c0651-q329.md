---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q329"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 329
question_label: "13.2 Exercise 26"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q329.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-28, sketch the solid whose volume is the indicated iterated integral.

26. $\displaystyle\int_0^1\int_0^1 (2-x-y)\,dy\,dx$

## Hint

The solid lies under the plane $z=2-x-y$ over the unit square $0\le x\le 1$, $0\le y\le 1$.

## Solution

The base is the unit square $R=[0,1]\times[0,1]$ and the height is $z=2-x-y$. The solid is bounded above by the plane $z=2-x-y$, below by $R$, and laterally by the vertical planes over the sides of $R$. The plane has height $2$ at the origin and drops to $0$ at the corner $(1,1)$, so the solid is a wedge-shaped block. Its volume is
$$\int_0^1\int_0^1 (2-x-y)\,dy\,dx = \int_0^1 \left(2-x-\frac{1}{2}\right)dx = \int_0^1 \left(\frac{3}{2}-x\right)dx = \frac{3}{2}-\frac{1}{2} = 1.$$
