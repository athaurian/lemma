---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q308"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 4 The Definite Integral - Problem Set 4.1 - Introduction to Area"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 56
question_label: "4.1 Exercise 56"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q308.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 232)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 53-58, find the area of the region under the curve $y = f(x)$ over the interval $[a, b]$. To do this, divide the interval $[a, b]$ into $n$ equal subintervals, calculate the area of the corresponding circumscribed polygon, and then let $n \to \infty$. (See the example for $y = x^2$ in the text.)

$$y = x^2; \quad a = -2, \ b = 2$$

## Hint

$x^2$ is even: by symmetry the area is twice the area over $[0,2]$.

## Solution

Since $x^2$ is even, the area over $[-2,2]$ is twice the area over $[0,2]$. On $[0,2]$ with $\Delta x = \frac2n$ and right endpoints,
$$A_n = 2\sum_{i=1}^{n}\left(\frac{2i}{n}\right)^2\frac2n = \frac{16}{n^3}\sum_{i=1}^n i^2 = \frac{16\,n(n+1)(2n+1)}{6n^3}.$$
As $n \to \infty$, $A_n \to \frac{16\cdot 2}{6} = \boxed{\frac{16}{3}}$.
