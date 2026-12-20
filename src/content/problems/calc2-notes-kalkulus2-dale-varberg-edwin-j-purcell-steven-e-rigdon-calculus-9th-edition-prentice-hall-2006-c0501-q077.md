---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q077"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 37
question_label: "9.9 Exercise 37"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q077.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find a formula for $R_6(x)$, the remainder for the Taylor polynomial of order 6 based at $a$. Then obtain a good bound for $|R_6(0.5)|$. See Examples 4 and 6.

$$f(x) = \ln(2+x); \quad a = 0$$

## Hint

Use the Lagrange form $R_6(x)=\frac{f^{(7)}(\xi)}{7!}(x-a)^7$, where $\xi$ lies between $a$ and $x$, then bound $|f^{(7)}(\xi)|$ on that interval.

## Solution

By the Lagrange remainder formula,

$$R_6(x)=\frac{f^{(7)}(\xi)}{7!}(x-a)^7,$$

where $\xi$ lies between $a$ and $x$. For $f(x)=\ln(2+x)$ we have $f^{(7)}(x)=\frac{6!}{(2+x)^7}$, hence

$$R_6(x)=\frac{x^7}{7(2+\xi)^7}.$$

At $x=0.5$ we have $|x-a|=0.5$ and $\xi$ in the interval stated above, so

$$|R_6(0.5)|\le \frac{(0.5)^7}{7\cdot 2^7}=\frac{1}{114688}\approx 8.72\times 10^{-6}.$$
