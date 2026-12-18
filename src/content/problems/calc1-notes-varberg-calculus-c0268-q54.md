---
id: calc1-notes-varberg-calculus-c0268-q54
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 54
question_label: '54'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q54.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
duplicate_of: calc1-notes-varberg-calculus-c0268-q57
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q57
- calc1-notes-varberg-calculus-c0268-q55
- calc1-notes-varberg-calculus-c0268-q53
- calc1-notes-varberg-calculus-c0268-q58
- calc1-notes-varberg-calculus-c0268-q56
---

## Problem

Find the area of the region under the curve $y = f(x)$ over the interval $[a,b]$. To do this, divide the interval $[a,b]$ into $n$ equal subintervals, calculate the area of the corresponding circumscribed polygon, and then let $n \to \infty$.

$$y = \frac12 x^2+1,\quad a = 0,\ b = 1$$

## Hint

The function is increasing on $[0,1]$, so use right endpoints $x_i = \frac{i}{n}$.

## Solution

With $\Delta x = \frac1n$,

$$A_n = \sum_{i=1}^{n}\left(\frac12\left(\frac{i}{n}\right)^2+1\right)\frac1n = \frac{1}{2n^3}\sum_{i=1}^{n} i^2 + 1 = \frac{n(n+1)(2n+1)}{12n^3}+1.$$

As $n \to \infty$, the fraction tends to $\frac{2}{12} = \frac16$, so $A = \frac16+1 = \boxed{\frac76}$.
