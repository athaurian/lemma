---
id: calc1-notes-varberg-calculus-c0268-q80
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.2
paper_slug: calc1-notes-varberg-calculus-c0268-ps52
question_number: 14
question_label: '14'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q80.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q78
---

## Problem

Evaluate the definite integral using the definition, as in Examples 3 and 4.

$$\int_{-2}^{1}\left(3x^2+2\right)\,dx$$

## Hint

Use $\bar{x}_i = -2+\frac{3i}{n}$ and expand $\bar{x}_i^2$.

## Solution

With $\Delta x = \frac3n$ and $\bar{x}_i = -2+\frac{3i}{n}$,

$$R_n = \frac3n\left[3\sum_{i=1}^{n}\bar{x}_i^2+2n\right].$$

Now $\sum \bar{x}_i^2 = \sum\left(4-\frac{12i}{n}+\frac{9i^2}{n^2}\right) = 4n-6(n+1)+\frac{9(n+1)(2n+1)}{6n}$. As $n \to \infty$, $\frac1n\sum\bar{x}_i^2 \to 4-6+3 = 1$. Therefore

$$R_n = 3\left[\frac3n\sum\bar{x}_i^2+2\right] \to 3(3\cdot 1+2) = \boxed{15}.$$
