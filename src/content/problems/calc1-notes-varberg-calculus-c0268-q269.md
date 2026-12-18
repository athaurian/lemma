---
id: calc1-notes-varberg-calculus-c0268-q269
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.5
paper_slug: calc1-notes-varberg-calculus-c0268-ps55
question_number: 18
question_label: '18'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q269.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)
duplicate_of: calc1-notes-varberg-calculus-c0268-q270
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q270
- calc1-notes-varberg-calculus-c0268-q268
- calc1-notes-varberg-calculus-c0268-q266
- calc1-notes-varberg-calculus-c0268-q271
- calc1-notes-varberg-calculus-c0268-q267
---

## Problem

Find all values of $c$ that satisfy the Mean Value Theorem for Integrals on the given interval.

$$f(x) = x(1-x),\quad [0,1]$$

## Hint

The average value is $\int_0^1\left(x-x^2\right)dx$.

## Solution

$$\int_0^1\left(x-x^2\right)dx = \frac12-\frac13 = \frac16.$$

Solving $c(1-c) = \frac16$ gives $c = \frac{1 \pm \sqrt{1-\frac23}}{2} = \boxed{\frac{1}{2} \pm \frac{1}{2\sqrt3}}$, both in $(0,1)$.
