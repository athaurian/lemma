---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q306"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 54
question_label: "4.1 Exercise 54"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q306.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 53-58, find the area of the region under the curve $y = f(x)$ over the interval $[a, b]$. To do this, divide the interval $[a, b]$ into $n$ equal subintervals, calculate the area of the corresponding circumscribed polygon, and then let $n \to \infty$. (See the example for $y = x^2$ in the text.)

$$y = \frac12x^2 + 1; \quad a = 0, \ b = 1$$

## Hint

Right endpoints, then use $\sum i^2$.

## Solution

$\Delta x = \frac1n$, $x_i = \frac{i}{n}$, and
$$A_n = \sum_{i=1}^n\left(\frac{i^2}{2n^2} + 1\right)\frac1n = \frac{1}{2n^3}\sum i^2 + 1 = \frac{n(n+1)(2n+1)}{12n^3} + 1.$$
As $n \to \infty$, the first term tends to $\frac{2}{12} = \frac16$, so
$$A = \boxed{\frac16 + 1 = \frac76}.$$
