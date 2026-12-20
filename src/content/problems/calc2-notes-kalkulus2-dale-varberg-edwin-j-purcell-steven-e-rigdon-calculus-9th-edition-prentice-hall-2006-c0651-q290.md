---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q290"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 290
question_label: "13.1 Exercise 18"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q290.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 15-20, sketch the solid whose volume is given by the following double integrals over the rectangle $R=\{(x,y):0\le x\le 2,\ 0\le y\le 3\}$.

18. $\displaystyle\iint_{R}(x-y+4)\,dA$

## Hint

The solid lies under the tilted plane $z=x-y+4$ over $R$.

## Solution

The solid is bounded above by the plane $z=x-y+4$ and below by $R$. Its volume is
$$\iint_{R}(x-y+4)\,dA=\int_{0}^{3}\int_{0}^{2}(x-y+4)\,dx\,dy=\int_{0}^{3}(2-2y+8)\,dy=\left[10y-y^{2}\right]_{0}^{3}=21.$$
