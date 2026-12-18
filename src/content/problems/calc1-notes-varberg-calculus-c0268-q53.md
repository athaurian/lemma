---
id: calc1-notes-varberg-calculus-c0268-q53
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 53
question_label: '53'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
duplicate_of: calc1-notes-varberg-calculus-c0268-q57
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q57
- calc1-notes-varberg-calculus-c0268-q55
- calc1-notes-varberg-calculus-c0268-q58
- calc1-notes-varberg-calculus-c0268-q56
- calc1-notes-varberg-calculus-c0268-q54
---

## Problem

Find the area of the region under the curve $y = f(x)$ over the interval $[a,b]$. To do this, divide the interval $[a,b]$ into $n$ equal subintervals, calculate the area of the corresponding circumscribed polygon, and then let $n \to \infty$.

$$y = x+2,\quad a = 0,\ b = 1$$

## Hint

The function is increasing, so the circumscribed polygon uses right endpoints $x_i = \frac{i}{n}$.

## Solution

With $\Delta x = \frac1n$ and $x_i = \frac{i}{n}$,

$$A_n = \sum_{i=1}^{n}\left(\frac{i}{n}+2\right)\frac1n = \frac{1}{n^2}\sum_{i=1}^{n} i + 2 = \frac{n(n+1)}{2n^2}+2.$$

As $n \to \infty$, $\frac{n(n+1)}{2n^2} \to \frac12$, so $A = \frac12+2 = \boxed{\frac52}$.

## Rubric Notes

Official answer key: $\frac52$.
