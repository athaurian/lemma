---
id: calc1-notes-varberg-calculus-c0268-q191
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 22
question_label: '22'
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q191.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)
duplicate_of: calc1-notes-varberg-calculus-c0268-q192
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q192
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x^2\left(x^3+5\right)^9 dx$$

## Hint

Let $u = x^3+5$, so $du = 3x^2\,dx$.

## Solution

$$\int x^2\left(x^3+5\right)^9 dx = \frac13\int u^9\,du = \boxed{\frac{1}{30}\left(x^3+5\right)^{10}+C}.$$
