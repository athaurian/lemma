---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q080"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 40
question_label: "9.9 Exercise 40"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q080.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 512)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 37-42, find a formula for $R_6(x)$, the remainder for the Taylor polynomial of order 6 based at $a$. Then obtain a good bound for $|R_6(0.5)|$. See Examples 4 and 6.

$$f(x) = \frac{1}{x-3}; \quad a = 1$$

## Hint

Use the Lagrange form $R_6(x)=\frac{f^{(7)}(\xi)}{7!}(x-a)^7$, where $\xi$ lies between $a$ and $x$, then bound $|f^{(7)}(\xi)|$ on that interval.

## Solution

By the Lagrange remainder formula,

$$R_6(x)=\frac{f^{(7)}(\xi)}{7!}(x-a)^7,$$

where $\xi$ lies between $a$ and $x$. For $f(x)=\frac{1}{x-3}$ we have $f^{(7)}(x)=-7!(x-3)^{-8}$, hence

$$R_6(x)=-(\xi-3)^{-8}(x-1)^7.$$

At $x=0.5$ we have $|x-a|=0.5$ and $\xi$ in the interval stated above, so

$$|R_6(0.5)|\le \frac{(0.5)^7}{2^8}=\frac{1}{32768}\approx 3.05\times 10^{-5}.$$
