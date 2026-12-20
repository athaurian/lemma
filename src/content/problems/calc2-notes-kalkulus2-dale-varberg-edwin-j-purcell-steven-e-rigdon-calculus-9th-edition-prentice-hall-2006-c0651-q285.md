---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q285"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 285
question_label: "13.1 Exercise 13"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q285.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 9-14, $R=\{(x,y):0\le x\le 6,\ 0\le y\le 4\}$ and $P$ is the partition of $R$ into six equal squares by the lines $x=2$, $x=4$, and $y=2$. Approximate $\displaystyle\iint_{R}f(x,y)\,dA$ by calculating the corresponding Riemann sum $\displaystyle\sum_{k=1}^{6}f(\bar x_k,\bar y_k)\,\Delta A_k$, assuming that $(\bar x_k,\bar y_k)$ are the centers of the six squares (see Example 2).

13. $f(x,y)=\sqrt{x+y}$

## Hint

The values are $\sqrt2,2,2,\sqrt6,\sqrt6,2\sqrt2$.

## Solution

At the centers,
$$\sqrt{2},\quad 2,\quad 2,\quad \sqrt{6},\quad \sqrt{6},\quad 2\sqrt{2},$$
whose sum is $3\sqrt{2}+4+2\sqrt{6}$. Hence
$$\sum f(\bar x_k,\bar y_k)\Delta A_k=4\left(3\sqrt{2}+4+2\sqrt{6}\right)=16+12\sqrt{2}+8\sqrt{6}\approx 52.6.$$
