---
id: "calc1-slides-07-integral-tentu-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - 07 Integral Tentu"
paper_slug: "calc1-slides-07-integral-tentu"
question_number: 5
question_label: "Contoh 2"
points: null
language: "id"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-07-integral-tentu-q05.py"
source_files:
  - "calc_01/slides/07_integral_tentu.pdf (p. 14)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Hitung jumlah Riemann untuk $f(x) = x^3 - 5x^2 + 2x + 8$ pada interval $[0,5]$ dengan menggunakan titik-titik partisi $0 < 1{,}1 < 2 < 3{,}2 < 4 < 5$ dan titik-titik sampel yang berpadanan $\bar{x}_1 = 0{,}5$, $\bar{x}_2 = 1{,}5$, $\bar{x}_3 = 2{,}5$, $\bar{x}_4 = 3{,}6$, $\bar{x}_5 = 5$.

## Hint

Each subinterval $[x_{i-1}, x_i]$ contributes $f(\bar{x}_i)\,\Delta x_i$ with $\Delta x_i = x_i - x_{i-1}$. Here the widths are unequal, so compute them one by one.

## Solution

The widths of the five subintervals are

$$\Delta x_1 = 1{,}1,\quad \Delta x_2 = 0{,}9,\quad \Delta x_3 = 1{,}2,\quad \Delta x_4 = 0{,}8,\quad \Delta x_5 = 1.$$

The function values at the sample points are

$$f(0{,}5) = \frac{63}{8},\quad f(1{,}5) = \frac{25}{8},\quad f(2{,}5) = -\frac{21}{8},\quad f(3{,}6) = -\frac{368}{125},\quad f(5) = 18.$$

Multiplying each value by its width and adding,

$$R = \frac{63}{8}(1{,}1) + \frac{25}{8}(0{,}9) - \frac{21}{8}(1{,}2) - \frac{368}{125}(0{,}8) + 18 = \frac{119849}{5000} = \boxed{23{,}9698}.$$
