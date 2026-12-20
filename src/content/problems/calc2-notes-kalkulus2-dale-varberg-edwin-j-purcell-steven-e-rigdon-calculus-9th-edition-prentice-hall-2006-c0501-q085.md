---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q085"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 45
question_label: "9.9 Exercise 45"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q085.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Find the third-order Maclaurin polynomial for $(1+x)^{1/2}$ and bound the error $R_3(x)$ for $-0.5 \le x \le 0.5$.

## Hint

$P_3(x)=1+\frac{x}{2}-\frac{x^2}{8}+\frac{x^3}{16}$, and $R_3(x)=\frac{f^{(4)}(\xi)}{4!}x^4$ with $f^{(4)}(x)=-\frac{15}{16}(1+x)^{-7/2}$.

## Solution

The binomial coefficients give

$$P_3(x)=1+\frac{x}{2}-\frac{x^2}{8}+\frac{x^3}{16}.$$

Since $f^{(4)}(x)=-\frac{15}{16}(1+x)^{-7/2}$,

$$R_3(x)=-\frac{15}{16}\cdot\frac{(1+\xi)^{-7/2}}{24}x^4,$$

where $\xi$ lies between $0$ and $x$. On $[-0.5,0.5]$ we have $|x|^4\le\frac{1}{16}$ and $(1+\xi)^{-7/2}\le(1-0.5)^{-7/2}=2^{7/2}=8\sqrt{2}$, hence

$$|R_3(x)|\le\frac{15}{16}\cdot 8\sqrt{2}\cdot\frac{1}{16\cdot 24}=\frac{5\sqrt{2}}{256}\approx 0.02762.$$
