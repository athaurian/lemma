---
id: calc1-notes-varberg-calculus-c0268-q58
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 58
question_label: '58'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q58.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
duplicate_of: calc1-notes-varberg-calculus-c0268-q57
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q57
- calc1-notes-varberg-calculus-c0268-q55
- calc1-notes-varberg-calculus-c0268-q53
- calc1-notes-varberg-calculus-c0268-q56
- calc1-notes-varberg-calculus-c0268-q54
---

## Problem

Find the area of the region under the curve $y = f(x)$ over the interval $[a,b]$. To do this, divide the interval $[a,b]$ into $n$ equal subintervals, calculate the area of the corresponding circumscribed polygon, and then let $n \to \infty$.

$$y = x^3+x,\quad a = 0,\ b = 1$$

## Hint

Split the sum into the $x^3$ part and the $x$ part, both increasing on $[0,1]$, and use right endpoints.

## Solution

With $\Delta x = \frac1n$ and $x_i = \frac{i}{n}$,

$$A_n = \sum_{i=1}^{n}\left[\left(\frac{i}{n}\right)^3+\frac{i}{n}\right]\frac1n = \frac{(n+1)^2}{4n^2} + \frac{n+1}{2n}.$$

As $n \to \infty$ the first term tends to $\frac14$ and the second to $\frac12$, so $A = \boxed{\frac34}$.
