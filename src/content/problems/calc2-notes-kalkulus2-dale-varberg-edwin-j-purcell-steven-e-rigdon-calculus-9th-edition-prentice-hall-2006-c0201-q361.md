---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q361"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 4
question_label: "4.3 Exercise 4"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q361.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-8, find a formula for and graph the accumulation function $A(x)$ that is equal to the indicated area.

The figure shows $y = t - 1$ on $[0,2]$ and $y = 1$ on $[2,4]$, shading the area from $t = 0$ to $t = x$.

## Hint

$A(x)$ is the signed area under $f$ from $0$ to $x$, i.e. $A(x) = \int_0^x f(t)\,dt$.

## Solution

For $0 \le x \le 2$: $A(x) = \int_0^x(t-1)\,dt = \frac{x^2}{2} - x$, so $A(2) = 0$. For $2 \le x \le 4$: $A(x) = 0 + \int_2^x 1\,dt = x - 2$. Hence
$$\boxed{A(x) = \begin{cases}\frac{x^2}{2} - x, & 0 \le x \le 2, \\ x - 2, & 2 \le x \le 4.\end{cases}}$$
The graph is a parabola arc from $(0,0)$ down to $(2,0)$ and then a straight line up to $(4,2)$.
