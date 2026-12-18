---
id: calc1-notes-varberg-calculus-c0268-q56
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 56
question_label: '56'
language: en
topics:
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q56.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 276 / book p. 271)
duplicate_of: calc1-notes-varberg-calculus-c0268-q57
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q57
- calc1-notes-varberg-calculus-c0268-q55
- calc1-notes-varberg-calculus-c0268-q53
- calc1-notes-varberg-calculus-c0268-q58
- calc1-notes-varberg-calculus-c0268-q54
---

## Problem

Find the area of the region under the curve $y = f(x)$ over the interval $[a,b]$. To do this, divide the interval $[a,b]$ into $n$ equal subintervals, calculate the area of the corresponding circumscribed polygon, and then let $n \to \infty$.

$$y = x^2,\quad a = -2,\ b = 2$$

## Hint

On each subinterval the circumscribed rectangle has height $\left(\max|x_{i-1}|,|x_i|\right)^2$. By symmetry the polygon is twice the corresponding one on $[0,2]$.

## Solution

For the regular partition of $[-2,2]$ into an even number $n$ of subintervals, symmetry gives

$$A_n = 2\sum_{j=1}^{n/2}\left(\frac{4j}{n}\right)^2\frac{4}{n} = \frac{64}{n^3}\sum_{j=1}^{n/2} j^2 = \frac{64}{n^3}\cdot\frac{(n/2)(n/2+1)(n+1)}{6}.$$

As $n \to \infty$ this tends to $\frac{64}{6}\cdot\frac{1}{8} = \frac{16}{3}$.


The limit equals the definite integral $\int_{-2}^{2} x^2\,dx = \boxed{\frac{16}{3}}$.
