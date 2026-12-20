---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q330"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 330
question_label: "13.2 Exercise 27"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q330.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 25-28, sketch the solid whose volume is the indicated iterated integral.

27. $\displaystyle\int_0^2\int_0^2 (x^2+y^2)\,dy\,dx$

## Hint

The solid lies under the paraboloid $z=x^2+y^2$ over the square $[0,2]\times[0,2]$.

## Solution

The base is the square $R=[0,2]\times[0,2]$ and the height is $z=x^2+y^2$. The solid is bounded above by the paraboloid $z=x^2+y^2$, below by $R$, and laterally by the vertical planes over the sides of $R$. It is lowest at the corner $(0,0)$ and highest at $(2,2)$, where $z=8$. Its volume is
$$\int_0^2\int_0^2 (x^2+y^2)\,dy\,dx = \int_0^2 \left(2x^2+\frac{8}{3}\right)dx = \frac{16}{3}+\frac{16}{3} = \frac{32}{3}.$$
