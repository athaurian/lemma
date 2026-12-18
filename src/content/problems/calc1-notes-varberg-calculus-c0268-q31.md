---
id: calc1-notes-varberg-calculus-c0268-q31
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 31
question_label: '31'
language: en
topics:
- definite-integrals
difficulty: 3
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q29
- calc1-notes-varberg-calculus-c0268-q30
---

## Problem

Use the identity $(i+1)^5-i^5 = 5i^4+10i^3+10i^2+5i+1$ to prove Special Sum Formula 4.

## Hint

Sum over $i = 1,\dots,n$, telescope the left side, and substitute Formulas 1-3.

## Solution

Summing the identity over $i = 1,\dots,n$ telescopes the left side:

$$(n+1)^5-1 = 5\sum i^4 + 10\sum i^3 + 10\sum i^2 + 5\sum i + n.$$

Substituting $\sum i^3 = \frac{n^2(n+1)^2}{4}$, $\sum i^2 = \frac{n(n+1)(2n+1)}{6}$ and $\sum i = \frac{n(n+1)}{2}$,

$$5\sum i^4 = n^5+\frac52 n^4+\frac53 n^3-\frac16 n,$$

so

$$\sum_{i=1}^{n} i^4 = \frac{6n^5+15n^4+10n^3-n}{30} = \boxed{\frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}}.$$

## Rubric Notes

Official answer key: $\sum_{i=1}^{n} i^4 = \frac{n(n+1)(2n+1)(3n^2+3n-1)}{30}$.
