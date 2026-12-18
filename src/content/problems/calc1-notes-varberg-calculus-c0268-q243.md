---
id: calc1-notes-varberg-calculus-c0268-q243
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 74
question_label: '74'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q243.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)
duplicate_of: calc1-notes-varberg-calculus-c0268-q242
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q242
- calc1-notes-varberg-calculus-c0268-q245
---

## Problem

First recognize the given limit as a definite integral and then evaluate that integral by the Second Fundamental Theorem of Calculus.

$$\lim_{n\to\infty}\sum_{i=1}^{n}\left(\frac{2i}{n}\right)^3\frac{2}{n}$$

## Hint

The sum is a right-endpoint Riemann sum for $f(x) = x^3$ on $[0,2]$.

## Solution

$$\lim_{n\to\infty}\sum_{i=1}^{n}\left(\frac{2i}{n}\right)^3\frac{2}{n} = \int_0^2 x^3\,dx = \left[\frac{x^4}{4}\right]_0^2 = \boxed{4}.$$
