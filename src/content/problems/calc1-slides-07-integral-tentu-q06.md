---
id: calc1-slides-07-integral-tentu-q06
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 6
question_label: Contoh 1
points: null
language: id
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q06.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 20)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-slides-07-integral-tentu-q07
also_appeared_in:
- calc1-slides-07-integral-tentu-q07
---

## Problem

Hitung $\int_{-2}^{3} (x + 3)\,dx$.

## Hint

Use the definition of the definite integral. Split $[-2,3]$ into $n$ equal parts and take right endpoints as sample points. Then let $n \to \infty$.

## Solution

Divide $[-2,3]$ into $n$ subintervals of equal length $\Delta x = \frac{5}{n}$. For each subinterval $[x_{i-1}, x_i]$ use $\bar{x}_i = x_i = -2 + \frac{5i}{n}$ as sample point. Then

$$R_n = \sum_{i=1}^{n} \left(-2 + \frac{5i}{n} + 3\right)\frac{5}{n} = \frac{5}{n}\sum_{i=1}^{n}\left(1 + \frac{5i}{n}\right).$$

Using $\sum_{i=1}^{n} 1 = n$ and $\sum_{i=1}^{n} i = \frac{n(n+1)}{2}$,

$$R_n = \frac{5}{n}\left(n + \frac{5}{n}\cdot\frac{n(n+1)}{2}\right) = 5 + \frac{25}{2}\cdot\frac{n+1}{n}.$$

Since $P \to 0$ exactly when $n \to \infty$,

$$\int_{-2}^{3} (x+3)\,dx = \lim_{n\to\infty} R_n = 5 + \frac{25}{2} = \boxed{\frac{35}{2}}.$$
