---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q031"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.8"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps98"
question_number: 31
question_label: "9.8 Exercise 31"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q031.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 505)"
rubric_files: []
has_diagram: false
---

## Problem

31. By writing $1/x = 1/[1 - (1 - x)]$ and using the known expansion of $1/(1 - x)$, find the Taylor series for $1/x$ in powers of $x - 1$.

## Hint

Put $h = x - 1$, so that $1 - x = -h$, and apply the geometric series.

## Solution

Write

$$\frac{1}{x} = \frac{1}{1 - (1 - x)}.$$

With $u = 1 - x$ and the geometric series $\frac{1}{1 - u} = 1 + u + u^2 + u^3 + \cdots$ for $|u| < 1$,

$$
\begin{aligned}
\frac{1}{x} &= 1 + (1 - x) + (1 - x)^2 + (1 - x)^3 + \cdots \\
&= 1 - (x - 1) + (x - 1)^2 - (x - 1)^3 + \cdots \\
&= \sum_{n=0}^{\infty} (-1)^n (x - 1)^n
\end{aligned}
$$

The series converges for $|1 - x| < 1$, that is for $0 < x < 2$.
