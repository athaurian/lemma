---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q320"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 320
question_label: "13.2 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q320.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 17-20, evaluate the indicated double integral over $R$.

17. $\displaystyle\iint_R xy^3\,dA$; $R=\{(x,y):0\le x\le 1,\ -1\le y\le 1\}$

## Hint

The integrand separates and $y^3$ is odd on the symmetric interval $[-1,1]$.

## Solution

The integrand is a product and $R$ is a rectangle:
$$\iint_R xy^3\,dA = \left(\int_0^1 x\,dx\right)\left(\int_{-1}^1 y^3\,dy\right).$$
The second factor is $0$ because $y^3$ is odd and the interval is symmetric, so the value is $0$.
