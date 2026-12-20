---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q365"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 8
question_label: "4.3 Exercise 8"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q365.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-8, find a formula for and graph the accumulation function $A(x)$ that is equal to the indicated area.

The figure shows the triangle wave $y = f(t)$ of period $2$ (peak $1$ at $t = 1, 3$, zero at $t = 0, 2, 4$), shading the area from $0$ to $x$.

## Hint

$A(x)$ is the signed area under $f$ from $0$ to $x$, i.e. $A(x) = \int_0^x f(t)\,dt$.

## Solution

On $[0,1]$: $f(t) = t$, so $A(x) = \frac{x^2}{2}$. On $[1,2]$: $f(t) = 2 - t$, so $A(x) = \frac12 + \int_1^x(2-t)\,dt = 1 - \frac{(2-x)^2}{2}$. The pattern repeats with period 2 (each triangle adds 1):
$$
A(x) = \begin{cases}
\frac{x^2}{2}, & 0 \le x \le 1, \\
1 - \frac{(2-x)^2}{2}, & 1 \le x \le 2, \\
1 + \frac{(x-2)^2}{2}, & 2 \le x \le 3, \\
2 - \frac{(4-x)^2}{2}, & 3 \le x \le 4.
\end{cases}
$$
The graph is a continuous curve made of parabolic arcs that stays nondecreasing (it is the accumulated area).
