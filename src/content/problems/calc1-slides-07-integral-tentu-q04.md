---
id: "calc1-slides-07-integral-tentu-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 4
question_label: "Contoh 1"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q04.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 13)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung jumlah Riemann untuk $f(x) = x^2 + 1$ pada interval $[-1,2]$ dengan menggunakan titik-titik partisi berjarak sama $0{,}5$, yang mana titik sample $\bar{x}_i$ merupakan titik-titik tengah pada intervalnya.

## Hint

A step of $0.5$ across an interval of length $3$ produces six subintervals. Evaluate $f$ at each midpoint, add the six values, and multiply the total by $\Delta x = 0.5$.

## Solution

The partition is $-1 < -0{,}5 < 0 < 0{,}5 < 1 < 1{,}5 < 2$, so $\Delta x = 0{,}5$ and the six midpoints are

$$-\frac{3}{4}, \quad -\frac{1}{4}, \quad \frac{1}{4}, \quad \frac{3}{4}, \quad \frac{5}{4}, \quad \frac{7}{4}.$$

At these points $f(x) = x^2 + 1$ takes the values

$$\frac{25}{16}, \quad \frac{17}{16}, \quad \frac{17}{16}, \quad \frac{25}{16}, \quad \frac{41}{16}, \quad \frac{65}{16}.$$

Their sum is $\frac{190}{16} = \frac{95}{8}$. The Riemann sum is

$$R = \frac{95}{8} \cdot 0{,}5 = \frac{95}{16} = \boxed{5{,}9375}.$$
