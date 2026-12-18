---
id: calc1-notes-varberg-calculus-c0268-q139
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 34
question_label: '34'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q139.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)
duplicate_of: calc1-notes-varberg-calculus-c0268-q138
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q138
---

## Problem

Use the Interval Additive Property and linearity to evaluate $\int_0^4 f(x)\,dx$. Begin by drawing a graph of $f$.

$$f(x) = \begin{cases} 1 & \text{if } 0 \le x < 1\\ x & \text{if } 1 \le x < 2\\ 4-x & \text{if } 2 \le x \le 4\end{cases}$$

## Hint

Split at $x = 1$ and $x = 2$ and read each piece as a triangle or trapezoid.

## Solution

$$\int_0^4 f(x)\,dx = \int_0^1 1\,dx + \int_1^2 x\,dx + \int_2^4 (4-x)\,dx.$$

The pieces have areas $1$, $\frac32$, and $2$. The total is

$$1+\frac32+2 = \boxed{\frac92}.$$
