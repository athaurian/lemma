---
id: calc1-notes-varberg-calculus-c0268-q86
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.2
paper_slug: calc1-notes-varberg-calculus-c0268-ps52
question_number: 20
question_label: '20'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q86.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)
duplicate_of: calc1-notes-varberg-calculus-c0268-q85
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q85
- calc1-notes-varberg-calculus-c0268-q83
- calc1-notes-varberg-calculus-c0268-q84
---

## Problem

Calculate $\int_a^b f(x)\,dx$, where $a$ and $b$ are the left and right end points for which $f$ is defined, by using the Interval Additive Property and the appropriate area formulas from plane geometry. Begin by graphing the given function.

$$f(x) = \begin{cases} -\sqrt{4-x^2} & \text{if } -2 \le x \le 0\\ -2x-2 & \text{if } 0 < x \le 2\end{cases}$$

## Hint

The first piece is a quarter of the circle of radius $2$ below the axis, the second a triangle below the axis.

## Solution

$$\int_{-2}^2 f(x)\,dx = \int_{-2}^0\left(-\sqrt{4-x^2}\right)dx + \int_0^2(-2x-2)\,dx.$$

The first integral is minus one quarter of the area of the circle of radius $2$, $-\pi$. The second is minus the area of a trapezoid with parallel sides $2$ and $6$ and height $2$, $-\frac{(2+6)\cdot 2}{2} = -8$. The total is

$$\boxed{-\pi-8}.$$
