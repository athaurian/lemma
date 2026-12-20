---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q274"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.1"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps131"
question_number: 274
question_label: "13.1 Exercise 2"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q274.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-4, let $R=\{(x,y):1\le x\le 4,\ 0\le y\le 2\}$. Evaluate $\displaystyle\iint_{R}f(x,y)\,dA$, where $f$ is the given function (see Example 1).

2. $f(x,y)=\begin{cases}-1 & 1\le x\le 4,\ 0\le y<1\\ 2 & 1\le x\le 4,\ 1\le y\le 2\end{cases}$

## Hint

Both subrectangles have width $3$.

## Solution

The lower strip $0\le y<1$ has area $3$ and value $-1$, and the upper strip $1\le y\le 2$ has area $3$ and value $2$:
$$\iint_{R}f\,dA=(-1)(3)+2(3)=3.$$
