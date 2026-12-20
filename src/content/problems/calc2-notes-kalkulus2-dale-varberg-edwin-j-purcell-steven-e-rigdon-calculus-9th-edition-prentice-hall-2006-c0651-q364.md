---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q364"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 364
question_label: "13.3 Exercise 19"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q364.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-20, evaluate the given double integral by changing it to an iterated integral.

19. $\displaystyle\iint_{S}\frac{2}{1+x^{2}}\,dA$; $S$ is the triangular region with vertices at $(0,0)$, $(2,2)$, and $(0,2)$.

## Hint

The triangle is $0\le x\le 2$, $x\le y\le 2$.

## Solution

For $0\le x\le 2$, $x\le y\le 2$, so
$$\iint_{S}\frac{2}{1+x^{2}}\,dA=\int_{0}^{2}\int_{x}^{2}\frac{2}{1+x^{2}}\,dy\,dx=\int_{0}^{2}\frac{2(2-x)}{1+x^{2}}dx=4\tan^{-1}2-\ln 5.$$
