---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q364"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 7
question_label: "4.3 Exercise 7"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q364.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-8, find a formula for and graph the accumulation function $A(x)$ that is equal to the indicated area.

The figure shows the step function $f(t) = 2$ on $[0,1)$, $1$ on $[1,2)$, $2$ on $[2,3)$, $1$ on $[3,4)$, $2$ on $[4,5)$, and shades the area from $0$ to $x$.

## Hint

$A(x)$ is the signed area under $f$ from $0$ to $x$, i.e. $A(x) = \int_0^x f(t)\,dt$.

## Solution

Accumulating the area unit by unit:
$$
A(x) = \begin{cases}
2x, & 0 \le x \le 1, \\
x + 1, & 1 \le x \le 2, \\
2x - 1, & 2 \le x \le 3, \\
x + 2, & 3 \le x \le 4, \\
2x - 2, & 4 \le x \le 5.
\end{cases}
$$
Check: $A(5) = 8$, the total shaded area ($2+1+2+1+2$). The graph is a continuous polygonal line, rising with slope 2 or 1 alternately.
