---
id: calc1-slides-07-integral-tentu-q07
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 7
question_label: Contoh 2
points: null
language: id
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q07.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 23)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-slides-07-integral-tentu-q06
---

## Problem

Hitung $\int_{-1}^{3} (2x^2 - 8)\,dx$.

## Hint

Use the definition of the definite integral with $n$ equal subintervals and right endpoints, and the formula $\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$.

## Solution

Divide $[-1,3]$ into $n$ subintervals of equal length $\Delta x = \frac{4}{n}$, with sample points $\bar{x}_i = x_i = -1 + \frac{4i}{n}$. Then

$$R_n = \sum_{i=1}^{n}\left(2\left(-1 + \frac{4i}{n}\right)^2 - 8\right)\frac{4}{n} = \frac{4}{n}\sum_{i=1}^{n}\left(-6 - \frac{16i}{n} + \frac{32i^2}{n^2}\right).$$

Using $\sum 1 = n$, $\sum i = \frac{n(n+1)}{2}$ and $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$,

$$R_n = \frac{4}{n}\left(-6n - \frac{16}{n}\cdot\frac{n(n+1)}{2} + \frac{32}{n^2}\cdot\frac{n(n+1)(2n+1)}{6}\right) = -24 - 32\frac{n+1}{n} + \frac{64}{3}\cdot\frac{(n+1)(2n+1)}{n^2}.$$

Since $P \to 0$ exactly when $n \to \infty$,

$$\int_{-1}^{3} (2x^2 - 8)\,dx = \lim_{n\to\infty} R_n = -24 - 32 + \frac{128}{3} = \boxed{-\frac{40}{3}}.$$
