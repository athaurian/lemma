---
id: calc1-notes-varberg-calculus-c0268-q192
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.4
paper_slug: calc1-notes-varberg-calculus-c0268-ps54
question_number: 23
question_label: '23'
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 303 / book p. 298)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q191
---

## Problem

Use the method of substitution to find the indefinite integral.

$$\int x\left(x^2+3\right)^{-12/7}dx$$

## Hint

Let $u = x^2+3$, so $du = 2x\,dx$.

## Solution

$$\int x\left(x^2+3\right)^{-12/7}dx = \frac12\int u^{-12/7}du = \frac12\cdot\left(-7\right)u^{-5/7}+C = \boxed{-\frac{7}{10}\left(x^2+3\right)^{-5/7}+C}.$$

## Rubric Notes

Official answer key: $-\frac{10}{7}\left(x^2+3\right)^{-5/7}+C$.

[Verification Note: The key prints $-\frac{10}{7}(\dots)^{-5/7}$, but differentiating $-\frac{7}{10}u^{-5/7}$ gives $u^{-12/7}\cdot\frac12$, which matches the integrand with the factor $x\,dx = \frac{du}{2}$. The coefficient $\frac{7}{10}$ is correct.]
