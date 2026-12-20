---
id: "calc2-slides-02-integral-review-q01"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 2 - 02 Integral Review"
paper_slug: "calc2-slides-02-integral-review"
question_number: 1
question_label: "Example 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-slides-02-integral-review-q01.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/Slides/1. Review Turunan dan Integral/02-Integral Review.pdf (p. 7)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no date, so academic_year and term are Unknown."
---

## Problem

Evaluate the Riemann sum $R_P$ for

$$
f(x) = (x + 1)(x - 2)(x - 4) = x^3 - 5x^2 + 2x + 8
$$

on the interval $[0, 5]$ using the partition $P$ with partition points $0 < 1.1 < 2 < 3.2 < 4 < 5$ and the corresponding sample points $\bar{x}_1 = 0.5$, $\bar{x}_2 = 1.5$, $\bar{x}_3 = 2.5$, $\bar{x}_4 = 3.6$, and $\bar{x}_5 = 5$.

## Hint

The Riemann sum adds $f(\bar{x}_i)\,\Delta x_i$ over the five subintervals, where $\Delta x_i$ is the width of the $i$-th subinterval.

## Solution

The subintervals are $[0, 1.1]$, $[1.1, 2]$, $[2, 3.2]$, $[3.2, 4]$, and $[4, 5]$, so $\Delta x_1 = 1.1$, $\Delta x_2 = 0.9$, $\Delta x_3 = 1.2$, $\Delta x_4 = 0.8$, and $\Delta x_5 = 1$. Substituting each sample point into $f(x) = x^3 - 5x^2 + 2x + 8$ gives

$$
f(0.5) = 7.875, \quad f(1.5) = 3.125, \quad f(2.5) = -2.625, \quad f(3.6) = -2.944, \quad f(5) = 18.
$$

Therefore

$$
\begin{aligned}
R_P &= \sum_{i=1}^{5} f(\bar{x}_i)\,\Delta x_i \\
&= f(0.5)(1.1 - 0) + f(1.5)(2 - 1.1) + f(2.5)(3.2 - 2) + f(3.6)(4 - 3.2) + f(5)(5 - 4) \\
&= (7.875)(1.1) + (3.125)(0.9) + (-2.625)(1.2) + (-2.944)(0.8) + 18(1) \\
&= 8.6625 + 2.8125 - 3.15 - 2.3552 + 18 \\
&= 23.9698.
\end{aligned}
$$
