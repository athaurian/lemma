---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q057"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 17
question_label: "9.9 Exercise 17"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q057.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Find the Maclaurin polynomial of order $n$ for $f(x)=1/(1-x)$. Then use it with $n=4$ to approximate each of the following.

(a) $f(0.1)$ (b) $f(0.5)$ (c) $f(0.9)$ (d) $f(2)$

## Hint

$1/(1-x)=1+x+x^2+\cdots$ is the geometric series, so $P_n(x)=1+x+\cdots+x^n$. Evaluate $P_4$ at the four points and compare with the exact values.

## Solution

For $|x|<1$, $\frac{1}{1-x}=1+x+x^2+\cdots$, hence

$$P_n(x)=1+x+x^2+\cdots+x^n=\frac{1-x^{n+1}}{1-x}.$$

With $n=4$, $P_4(x)=1+x+x^2+x^3+x^4$:

(a) $P_4(0.1)=1.1111$ against the exact $f(0.1)=\frac{1}{0.9}=1.111111\ldots$

(b) $P_4(0.5)=1.9375$ against the exact $f(0.5)=2$

(c) $P_4(0.9)=1+0.9+0.81+0.729+0.6561=4.0951$ against the exact $f(0.9)=10$

(d) $P_4(2)=1+2+4+8+16=31$ against the exact $f(2)=-1$

The approximations are good near $0$ and meaningless far from $0$, because the series converges only for $|x|<1$.
