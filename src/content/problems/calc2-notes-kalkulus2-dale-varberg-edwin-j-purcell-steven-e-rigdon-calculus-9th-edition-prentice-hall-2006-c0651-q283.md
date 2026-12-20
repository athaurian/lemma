---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q283"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 283
question_label: "13.1 Exercise 11"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q283.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-14, $R=\{(x,y):0\le x\le 6,\ 0\le y\le 4\}$ and $P$ is the partition of $R$ into six equal squares by the lines $x=2$, $x=4$, and $y=2$. Approximate $\displaystyle\iint_{R}f(x,y)\,dA$ by calculating the corresponding Riemann sum $\displaystyle\sum_{k=1}^{6}f(\bar x_k,\bar y_k)\,\Delta A_k$, assuming that $(\bar x_k,\bar y_k)$ are the centers of the six squares (see Example 2).

11. $f(x,y)=x^{2}+2y^{2}$

## Hint

Evaluate at the six centers and multiply by $\Delta A=4$.

## Solution

The values at $(1,1),(1,3),(3,1),(3,3),(5,1),(5,3)$ are $3,19,11,27,27,43$, whose sum is $130$. Hence
$$\sum f(\bar x_k,\bar y_k)\Delta A_k=130\cdot 4=520.$$
