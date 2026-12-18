---
id: calc1-notes-varberg-calculus-c0268-q52
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 52
question_label: '52'
language: en
topics:
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q52.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
duplicate_of: calc1-notes-varberg-calculus-c0268-q51
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q51
- calc1-notes-varberg-calculus-c0268-q49
- calc1-notes-varberg-calculus-c0268-q50
---

## Problem

Sketch the graph of the given function over the interval $[a,b]$, then divide $[a,b]$ into $n$ equal subintervals. Finally, calculate the area of the corresponding circumscribed polygon.

$$f(x) = 3x^2+x+1,\quad a = -1,\ b = 1,\ n = 10$$

## Hint

The parabola has its minimum at $x = -\frac16$, so on each subinterval the maximum is at the endpoint farther from $-\frac16$.

## Solution

Here $\Delta x = 0.2$. The values of $f$ at the partition points $-1, -0.8, \dots, 1$ are

$$3,\ 2.12,\ 1.48,\ 1.08,\ 0.92,\ 1,\ 1.32,\ 1.88,\ 2.68,\ 3.72,\ 5.$$

Since $f$ decreases up to $x = -\frac16$ and increases afterwards, the circumscribed height on each subinterval is the larger of the two endpoint values. The ten maxima are

$$3,\ 2.12,\ 1.48,\ 1.08,\ 1,\ 1.32,\ 1.88,\ 2.68,\ 3.72,\ 5,$$

whose sum is $23.28$. Therefore

$$A = 23.28\cdot 0.2 = 4.656 = \boxed{\frac{582}{125}}.$$
