---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q360"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 360
question_label: "13.3 Exercise 15"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q360.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-20, evaluate the given double integral by changing it to an iterated integral.

15. $\displaystyle\iint_{S}xy\,dA$; $S$ is the region bounded by $y=x^{2}$ and $y=1$.

## Hint

For $-1\le x\le 1$, $x^{2}\le y\le 1$. The integrand is odd in $x$.

## Solution

$S$ is $x^{2}\le y\le 1$ with $-1\le x\le 1$:
$$\iint_{S}xy\,dA=\int_{-1}^{1}\int_{x^{2}}^{1}xy\,dy\,dx=\int_{-1}^{1}x\cdot\frac{1-x^{4}}{2}dx=0,$$
since the integrand is odd in $x$.
