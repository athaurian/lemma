---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q102"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.4 - The Second Fundamental Theorem of Calculus and the Method of Substitution"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251"
question_number: 74
question_label: "4.4 Exercise 74"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0251-q102.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 252)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Evaluate $\int_{-2}^{4} (2[x] - 3|x|)\,dx$.

## Hint

Split at the integers, where $[x]$ is constant on each interval $[k, k+1)$. Handle $|x|$ separately on $[-2,0]$ and $[0,4]$.

## Solution

Write $[x]$ for the greatest integer in $x$. On $[k, k+1)$ we have $[x] = k$, so
$$\int_{-2}^{4} [x]\,dx = (-2) + (-1) + 0 + 1 + 2 + 3 = 3.$$
And
$$\int_{-2}^{4} |x|\,dx = \int_{-2}^0 (-x)\,dx + \int_0^4 x\,dx = 2 + 8 = 10.$$
Therefore
$$\int_{-2}^{4} (2[x] - 3|x|)\,dx = 2\cdot 3 - 3\cdot 10 = \boxed{-24}.$$
