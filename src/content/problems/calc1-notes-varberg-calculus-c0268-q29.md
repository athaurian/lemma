---
id: calc1-notes-varberg-calculus-c0268-q29
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 29
question_label: '29'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
duplicate_of: calc1-notes-varberg-calculus-c0268-q31
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q31
- calc1-notes-varberg-calculus-c0268-q30
---

## Problem

Use the identity $(i+1)^3-i^3 = 3i^2+3i+1$ to prove Special Sum Formula 2.

## Hint

Sum the identity over $i = 1,\dots,n$ and note that the left side telescopes.

## Solution

Summing over $i = 1,\dots,n$, the left side telescopes:

$$\sum_{i=1}^{n}\left[(i+1)^3-i^3\right] = (n+1)^3-1.$$

The right side is $3\sum i^2 + 3\sum i + n$, so

$$3\sum_{i=1}^{n} i^2 = (n+1)^3-1-3\cdot\frac{n(n+1)}{2}-n = n^3+\frac32 n^2+\frac12 n.$$

Dividing by $3$ gives

$$\sum_{i=1}^{n} i^2 = \frac{2n^3+3n^2+n}{6} = \frac{n(n+1)(2n+1)}{6}.$$

## Rubric Notes

Official answer key: $\sum_{i=1}^{n} i^2 = \frac{n(n+1)(2n+1)}{6}$.
