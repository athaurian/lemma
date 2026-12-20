---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q360"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 3
question_label: "4.3 Exercise 3"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q360.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-8, find a formula for and graph the accumulation function $A(x)$ that is equal to the indicated area.

The figure shows the line through $(0,-1)$, $(1,0)$ and $(2,1)$, i.e. $y = t - 1$, and shades the area between the line and the $t$-axis from $t = 0$ to $t = x$.

## Hint

$A(x)$ is the signed area under $f$ from $0$ to $x$, i.e. $A(x) = \int_0^x f(t)\,dt$.

## Solution

Here $f(t) = t - 1$, so
$$A(x) = \int_0^x (t-1)\,dt = \boxed{\frac{x^2}{2} - x} = \frac{(x-1)^2 - 1}{2}.$$
Its graph is the parabola with vertex $(1, -\tfrac12)$ passing through $(0,0)$ and $(2,0)$.
