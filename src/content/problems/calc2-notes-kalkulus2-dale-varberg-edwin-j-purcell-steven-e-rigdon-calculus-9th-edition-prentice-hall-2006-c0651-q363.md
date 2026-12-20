---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q363"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 363
question_label: "13.3 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q363.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-20, evaluate the given double integral by changing it to an iterated integral.

18. $\displaystyle\iint_{S}(x^{2}-xy)\,dA$; $S$ is the region between $y=x$ and $y=3x-x^{2}$.

## Hint

The curves meet at $x=0$ and $x=2$, with $x\le 3x-x^{2}$ there.

## Solution

The curves meet where $x=3x-x^{2}$, that is at $x=0$ and $x=2$, and $x\le 3x-x^{2}$ on $[0,2]$. Then
$$\iint_{S}(x^{2}-xy)\,dA=\int_{0}^{2}\int_{x}^{3x-x^{2}}(x^{2}-xy)\,dy\,dx=\int_{0}^{2}\left(2x^{4}-2x^{3}-\frac{x^{5}}{2}\right)dx=-\frac{8}{15}.$$
