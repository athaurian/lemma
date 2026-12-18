---
id: calc1-notes-varberg-calculus-c0268-q161
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.3
paper_slug: calc1-notes-varberg-calculus-c0268-ps53
question_number: 56
question_label: '56'
language: en
topics:
- definite-integrals
difficulty: 1
question_format: true-false
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q161.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 295 / book p. 290)
duplicate_of: calc1-notes-varberg-calculus-c0268-q162
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q162
---

## Problem

Decide whether the statement is true or false. Then justify your answer.

If $\int_a^b f(x)\,dx \ge 0$, then $f(x) \ge 0$ for all $x$ in $[a,b]$.

## Hint

Look for a function with negative values whose signed area is still nonnegative.

## Solution

False. For $f(x) = x$ on $[-1,1]$ we have $\int_{-1}^{1} x\,dx = 0 \ge 0$, but $f(-1) = -1 < 0$. So the integral can be nonnegative without $f$ being nonnegative everywhere.
