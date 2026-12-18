---
id: calc1-notes-varberg-calculus-c0268-q30
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 30
question_label: '30'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: self-derived
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)
duplicate_of: calc1-notes-varberg-calculus-c0268-q31
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q31
- calc1-notes-varberg-calculus-c0268-q29
---

## Problem

Use the identity $(i+1)^4-i^4 = 4i^3+6i^2+4i+1$ to prove Special Sum Formula 3.

## Hint

Sum over $i = 1,\dots,n$, telescope the left side, and substitute Formula 2.

## Solution

Summing over $i = 1,\dots,n$:

$$(n+1)^4-1 = 4\sum i^3 + 6\sum i^2 + 4\sum i + n.$$

Using $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$ and $\sum i = \frac{n(n+1)}{2}$,

$$4\sum i^3 = (n+1)^4-1-n(n+1)(2n+1)-2n(n+1)-n.$$

Expanding, $(n+1)^4-1 = n^4+4n^3+6n^2+4n$, and the subtracted terms total $2n^3+5n^2+3n$, so

$$4\sum i^3 = n^4+2n^3+n^2 = n^2(n+1)^2, \qquad \sum_{i=1}^{n} i^3 = \left[\frac{n(n+1)}{2}\right]^2.$$
