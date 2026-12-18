---
id: calc1-notes-varberg-calculus-c0268-q118
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 13
question_label: '13'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Varberg.pdf (PDF p. 294 / book p. 289)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q117
---

## Problem

Suppose that $\int_0^1 f(x)\,dx = 2$, $\int_1^2 f(x)\,dx = 3$, $\int_0^1 g(x)\,dx = -1$, and $\int_0^2 g(x)\,dx = 4$. Use properties of definite integrals (linearity, interval additivity, and so on) to calculate

$$\int_2^1\left[2f(s)+5g(s)\right]ds.$$

## Hint

First find $\int_1^2 g = \int_0^2 g - \int_0^1 g$, then reverse the limits.

## Solution

$$\int_1^2 g(s)\,ds = \int_0^2 g(s)\,ds - \int_0^1 g(s)\,ds = 4-(-1) = 5.$$

Reversing the limits of integration changes the sign:

$$\int_2^1\left[2f(s)+5g(s)\right]ds = -\left[2\int_1^2 f(s)\,ds + 5\int_1^2 g(s)\,ds\right] = -\left[2\cdot 3+5\cdot 5\right] = \boxed{-31}.$$

## Rubric Notes

Official answer key: $-31$.
