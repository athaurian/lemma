---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q361"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 361
question_label: "13.3 Exercise 16"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q361.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-20, evaluate the given double integral by changing it to an iterated integral.

16. $\displaystyle\iint_{S}(x+y)\,dA$; $S$ is the triangular region with vertices $(0,0)$, $(0,4)$, and $(1,4)$.

## Hint

The triangle is $0\le x\le 1$, $4x\le y\le 4$.

## Solution

The edge from $(0,0)$ to $(1,4)$ is $y=4x$, so
$$\iint_{S}(x+y)\,dA=\int_{0}^{1}\int_{4x}^{4}(x+y)\,dy\,dx=\int_{0}^{1}\left(8+4x-12x^{2}\right)dx=6.$$
