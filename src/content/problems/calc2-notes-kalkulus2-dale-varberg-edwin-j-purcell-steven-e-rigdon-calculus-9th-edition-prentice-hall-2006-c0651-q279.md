---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q279"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 279
question_label: "13.1 Exercise 7"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q279.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $R=\{(x,y):0\le x\le 2,\ 0\le y\le 2\}$, $R_1=\{(x,y):0\le x\le 2,\ 0\le y\le 1\}$, and $R_2=\{(x,y):0\le x\le 2,\ 1\le y\le 2\}$. Suppose, in addition, that
$$\iint_{R}f(x,y)\,dA=3,\qquad \iint_{R}g(x,y)\,dA=5,\qquad \iint_{R_1}g(x,y)\,dA=2.$$
Use the properties of integrals to evaluate the integrals in Problems 5-8.

7. $\displaystyle\iint_{R_2}g(x,y)\,dA$

## Hint

Use additivity over $R=R_1\cup R_2$, which share only an edge.

## Solution

Since $R=R_1\cup R_2$ up to an edge of area zero,
$$\iint_{R_2}g\,dA=\iint_{R}g\,dA-\iint_{R_1}g\,dA=5-2=3.$$
