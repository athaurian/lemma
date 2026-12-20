---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q363"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.3 - The First Fundamental Theorem of Calculus"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 6
question_label: "4.3 Exercise 6"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q363.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 250)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-8, find a formula for and graph the accumulation function $A(x)$ that is equal to the indicated area.

The figure shows the line $y = \frac{t}{2} - 1$ through $(0,-1)$, $(2,0)$ and $(4,1)$, shading the area from $t = 0$ to $t = x$.

## Hint

$A(x)$ is the signed area under $f$ from $0$ to $x$, i.e. $A(x) = \int_0^x f(t)\,dt$.

## Solution

$$A(x) = \int_0^x\left(\frac t2 - 1\right)dt = \boxed{\frac{x^2}{4} - x} = \frac{(x-2)^2}{4} - 1.$$
Its graph is a parabola with vertex $(2,-1)$ passing through $(0,0)$ and $(4,0)$.
