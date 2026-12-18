---
id: calc1-notes-varberg-calculus-c0268-q242
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 73
question_label: '73'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 305 / book p. 300)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q245
- calc1-notes-varberg-calculus-c0268-q243
---

## Problem

First recognize the given limit as a definite integral and then evaluate that integral by the Second Fundamental Theorem of Calculus.

$$\lim_{n\to\infty}\sum_{i=1}^{n}\left(\frac{3i}{n}\right)^2\frac{3}{n}$$

## Hint

The sum is a right-endpoint Riemann sum for $f(x) = x^2$ on $[0,3]$.

## Solution

With $\Delta x = \frac3n$ and $\bar{x}_i = \frac{3i}{n}$,

$$\lim_{n\to\infty}\sum_{i=1}^{n}\left(\frac{3i}{n}\right)^2\frac{3}{n} = \int_0^3 x^2\,dx = \left[\frac{x^3}{3}\right]_0^3 = \boxed{9}.$$

## Rubric Notes

Official answer key: $9$.
