---
id: calc1-notes-varberg-calculus-c0268-q119
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 14
question_label: '14'
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q119.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)
duplicate_of: calc1-notes-varberg-calculus-c0268-q116
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q116
---

## Problem

Suppose that $\int_0^1 f(x)\,dx = 2$, $\int_1^2 f(x)\,dx = 3$, $\int_0^1 g(x)\,dx = -1$, and $\int_0^2 g(x)\,dx = 4$. Use properties of definite integrals (linearity, interval additivity, and so on) to calculate

$$\int_1^2\left[3f(x)+2g(x)\right]dx.$$

## Hint

On $[1,2]$, $\int f = 3$ and $\int g = 5$.

## Solution

$$\int_1^2 g(x)\,dx = 4-(-1) = 5,$$

so

$$\int_1^2\left[3f(x)+2g(x)\right]dx = 3\cdot 3+2\cdot 5 = \boxed{19}.$$
