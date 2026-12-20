---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q341"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 341
question_label: "13.2 Exercise 38"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q341.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 693)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-39, evaluate each iterated integral.

38. $\displaystyle\int_{-2}^2\int_{-1}^1 [x^2]y^3\,dy\,dx$

## Hint

$[x^2]$ is constant in $y$, and $y^3$ is odd on $[-1,1]$.

## Solution

$[x^2]$ depends only on $x$, so
$$\int_{-2}^2\int_{-1}^1 [x^2]y^3\,dy\,dx = \left(\int_{-2}^2 [x^2]\,dx\right)\left(\int_{-1}^1 y^3\,dy\right).$$
The second factor is $0$ because $y^3$ is odd and $[-1,1]$ is symmetric, so the value is $0$.
