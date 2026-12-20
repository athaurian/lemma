---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q387"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 387
question_label: "13.3 Exercise 42"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q387.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\displaystyle\iint_{S}\sin(xy^{2})\,dA$, where $S$ is the annulus $\{(x,y):1\le x^{2}+y^{2}\le 4\}$. Hint: Done without thinking, this problem is hard; using symmetry, it is trivial.

## Hint

The annulus is symmetric about the $y$-axis and $\sin(xy^{2})$ is odd in $x$.

## Solution

The annulus is symmetric about the $y$-axis, and
$$\sin\left((-x)y^{2}\right)=-\sin(xy^{2}).$$
The integral of an odd function over a region symmetric about the $y$-axis is $0$, so
$$\iint_{S}\sin(xy^{2})\,dA=0.$$
