---
id: calc1-notes-varberg-calculus-c0268-q205
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 36
question_label: '36'
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q205.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)
duplicate_of: calc1-notes-varberg-calculus-c0268-q204
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q204
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_{-1}^0\left(2x^3+1\right)3x^2\,dx$$

## Hint

Let $u = 2x^3+1$, so $du = 6x^2dx$, and change the limits to $u = -1$ and $u = 1$.

## Solution

With $u = 2x^3+1$ and $3x^2dx = \frac{du}{2}$,

$$\int_{-1}^0\left(2x^3+1\right)3x^2\,dx = \frac12\int_{-1}^{1}u\,du = \boxed{0},$$

because the interval is symmetric about $0$.
