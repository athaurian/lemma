---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q365"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 365
question_label: "13.3 Exercise 20"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q365.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-20, evaluate the given double integral by changing it to an iterated integral.

20. $\displaystyle\iint_{S}x\,dA$; $S$ is the region between $y=x$ and $y=x^{3}$. (Note that $S$ has two parts.)

## Hint

On $-1\le x\le 0$, $x\le y\le x^{3}$; on $0\le x\le 1$, $x^{3}\le y\le x$.

## Solution

The curves meet at $x=-1,0,1$. On $[-1,0]$, $x\le y\le x^{3}$, and on $[0,1]$, $x^{3}\le y\le x$:
$$\iint_{S}x\,dA=\int_{-1}^{0}\int_{x}^{x^{3}}x\,dy\,dx+\int_{0}^{1}\int_{x^{3}}^{x}x\,dy\,dx=-\frac{2}{15}+\frac{2}{15}=0.$$
