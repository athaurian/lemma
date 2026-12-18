---
id: calc1-notes-varberg-calculus-c0268-q78
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.2
paper_slug: calc1-notes-varberg-calculus-c0268-ps52
question_number: 12
question_label: '12'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q78.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)
duplicate_of: calc1-notes-varberg-calculus-c0268-q80
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q80
---

## Problem

Evaluate the definite integral using the definition, as in Examples 3 and 4.

$$\int_{0}^{2}\left(x^2+1\right)\,dx$$

## Hint

Use right endpoints $\bar{x}_i = \frac{2i}{n}$ and $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$.

## Solution

With $\Delta x = \frac2n$,

$$R_n = \sum_{i=1}^{n}\left[\left(\frac{2i}{n}\right)^2+1\right]\frac2n = \frac{8}{n^3}\cdot\frac{n(n+1)(2n+1)}{6}+2.$$

As $n \to \infty$ the first term tends to $\frac{16}{6} = \frac83$, so

$$\int_0^2\left(x^2+1\right)dx = \frac83+2 = \boxed{\frac{14}{3}}.$$
