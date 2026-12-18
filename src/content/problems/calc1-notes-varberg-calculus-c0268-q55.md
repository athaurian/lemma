---
id: calc1-notes-varberg-calculus-c0268-q55
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.1
paper_slug: calc1-notes-varberg-calculus-c0268-ps51
question_number: 55
question_label: '55'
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
- calc1-notes-varberg-calculus-c0268-q53
- calc1-notes-varberg-calculus-c0268-q58
- calc1-notes-varberg-calculus-c0268-q56
- calc1-notes-varberg-calculus-c0268-q54
---

## Problem

Find the area of the region under the curve $y = f(x)$ over the interval $[a,b]$. To do this, divide the interval $[a,b]$ into $n$ equal subintervals, calculate the area of the corresponding circumscribed polygon, and then let $n \to \infty$.

$$y = 2x+2,\quad a = -1,\ b = 1$$

Hint: $x_i = -1+\frac{2i}{n}$.

## Hint

Use the suggested sample points and sum the resulting arithmetic progression.

## Solution

With $x_i = -1+\frac{2i}{n}$ and $\Delta x = \frac2n$, the integrand is $2x_i+2 = \frac{4i}{n}$. Then

$$A_n = \sum_{i=1}^{n}\frac{4i}{n}\cdot\frac2n = \frac{8}{n^2}\cdot\frac{n(n+1)}{2} = 4\cdot\frac{n+1}{n}.$$

As $n \to \infty$, $A_n \to \boxed{4}$.

## Rubric Notes

Official answer key: $4$.
