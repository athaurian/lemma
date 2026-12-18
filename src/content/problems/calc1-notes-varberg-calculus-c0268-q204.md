---
id: calc1-notes-varberg-calculus-c0268-q204
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 35
question_label: '35'
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 304 / book p. 299)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q205
---

## Problem

Use the Substitution Rule for Definite Integrals to evaluate the definite integral.

$$\int_0^1\left(x^2+1\right)^{10}2x\,dx$$

## Hint

Let $u = x^2+1$, so $du = 2x\,dx$, and change the limits to $u = 1$ and $u = 2$.

## Solution

With $u = x^2+1$,

$$\int_0^1\left(x^2+1\right)^{10}2x\,dx = \int_1^2 u^{10}du = \left[\frac{u^{11}}{11}\right]_1^2 = \frac{2048-1}{11} = \boxed{\frac{2047}{11}}.$$

## Rubric Notes

Official answer key: $\frac{2047}{11}$.
