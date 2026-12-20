---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q304"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 52
question_label: "4.1 Exercise 52"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q304.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 49-52, sketch the graph of the given function over the interval $[a, b]$; then divide $[a, b]$ into $n$ equal subintervals. Finally, calculate the area of the corresponding circumscribed polygon.

$$f(x) = 3x^2 + x + 1; \quad a = -1, \ b = 1, \ n = 10$$

## Hint

The parabola opens upward with vertex at $x = -\frac16$; on each subinterval the maximum is at an endpoint.

## Solution

$\Delta x = \frac15$. The vertex is at $x = -\frac16$, so on each subinterval the maximum of $f$ occurs at the endpoint farther from $-\frac16$:
$$A \approx \frac15\sum_{k=1}^{10}\max\left\{f(x_{k-1}), f(x_k)\right\} = \frac15\cdot\frac{582}{25} = \boxed{\frac{582}{125} = 4.656}.$$
