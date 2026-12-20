---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q087"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 47
question_label: "9.9 Exercise 47"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q087.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

Find the third-order Maclaurin polynomial for $(1+x)^{-1/2}$ and bound the error $R_3(x)$ if $-0.05 \le x \le 0.05$.

## Hint

$P_3(x)=1-\frac{x}{2}+\frac{3x^2}{8}-\frac{5x^3}{16}$, and $f^{(4)}(x)=\frac{105}{16}(1+x)^{-9/2}$.

## Solution

The binomial coefficients give

$$P_3(x)=1-\frac{x}{2}+\frac{3x^2}{8}-\frac{5x^3}{16}.$$

Since $f^{(4)}(x)=\frac{105}{16}(1+x)^{-9/2}$,

$$R_3(x)=\frac{105}{16}\cdot\frac{(1+\xi)^{-9/2}}{24}x^4,$$

where $\xi$ lies between $0$ and $x$. On $[-0.05,0.05]$ we have $|x|^4\le(0.05)^4$ and $(1+\xi)^{-9/2}\le(0.95)^{-9/2}$, hence

$$|R_3(x)|\le\frac{105}{16}\cdot(0.95)^{-9/2}\cdot\frac{(0.05)^4}{24}\approx 2.15\times 10^{-6}.$$
