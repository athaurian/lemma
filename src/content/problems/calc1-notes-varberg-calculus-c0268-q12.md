---
id: calc1-notes-varberg-calculus-c0268-q12
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 12
question_label: '12'
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q12.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 275 / book p. 270)
duplicate_of: calc1-notes-varberg-calculus-c0268-q09
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q09
- calc1-notes-varberg-calculus-c0268-q10
---

## Problem

Write the indicated sum in sigma notation.

$$1-2+3-4+\dots-100$$

## Hint

The signs alternate, so the $i$-th term is $i$ multiplied by $(-1)^{i+1}$.

## Solution

The $i$-th term has magnitude $i$ and is positive for odd $i$ and negative for even $i$, so it is $(-1)^{i+1} i$:

$$1-2+3-4+\dots-100 = \boxed{\sum_{i=1}^{100}(-1)^{i+1} i}.$$
