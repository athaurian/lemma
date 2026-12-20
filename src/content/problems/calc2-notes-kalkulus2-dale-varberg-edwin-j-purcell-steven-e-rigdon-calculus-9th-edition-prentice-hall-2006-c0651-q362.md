---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q362"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 362
question_label: "13.3 Exercise 17"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q362.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-20, evaluate the given double integral by changing it to an iterated integral.

17. $\displaystyle\iint_{S}(x^{2}+2y)\,dA$; $S$ is the region between $y=x^{2}$ and $y=\sqrt{x}$.

## Hint

The curves meet at $x=0$ and $x=1$, with $x^{2}\le\sqrt{x}$ there.

## Solution

For $0\le x\le 1$, $x^{2}\le y\le\sqrt{x}$:
$$\iint_{S}(x^{2}+2y)\,dA=\int_{0}^{1}\int_{x^{2}}^{\sqrt{x}}(x^{2}+2y)\,dy\,dx=\int_{0}^{1}\left(x^{5/2}-x^{4}+x-x^{4}\right)dx=\frac{2}{7}-\frac{2}{5}+\frac{1}{2}=\frac{27}{70}.$$
