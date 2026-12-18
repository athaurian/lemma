---
id: calc1-notes-varberg-calculus-c0268-q141
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 36
question_label: '36'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q141.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 294 / book p. 289)
duplicate_of: calc1-notes-varberg-calculus-c0268-q140
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q140
---

## Problem

Use the Interval Additive Property and linearity to evaluate $\int_0^4 f(x)\,dx$. Begin by drawing a graph of $f$.

$$f(x) = 3+|x-3|$$

## Hint

Split $\int_0^4 f = \int_0^4 3\,dx + \int_0^4 |x-3|\,dx$.

## Solution

$$\int_0^4 f(x)\,dx = 12 + \int_0^4 |x-3|\,dx.$$

The absolute-value piece consists of two triangles with base $1$ and height $1$ on $[2,3]$... more directly,

$$\int_0^4 |x-3|dx = \int_0^3(3-x)dx+\int_3^4(x-3)dx = \frac92+\frac12 = 5.$$

The total is

$$12+5 = \boxed{17}.$$
