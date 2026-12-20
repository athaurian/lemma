---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q311"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps132"
question_number: 311
question_label: "13.2 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q311.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 692)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-16, evaluate each of the iterated integrals.

8. $\displaystyle\int_0^{\ln 3}\int_0^{\ln 2} e^{x+y}\,dy\,dx$

## Hint

Write $e^{x+y}=e^x e^y$ and use the known values $e^{\ln 2}=2$ and $e^{\ln 3}=3$.

## Solution

Since $e^{x+y}=e^x e^y$,
$$\int_0^{\ln 3}\int_0^{\ln 2} e^{x+y}\,dy\,dx = \left(\int_0^{\ln 3} e^x\,dx\right)\left(\int_0^{\ln 2} e^y\,dy\right) = (3-1)(2-1) = 2.$$
