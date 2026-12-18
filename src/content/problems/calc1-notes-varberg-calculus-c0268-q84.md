---
id: calc1-notes-varberg-calculus-c0268-q84
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.2
paper_slug: calc1-notes-varberg-calculus-c0268-ps52
question_number: 18
question_label: '18'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q84.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)
duplicate_of: calc1-notes-varberg-calculus-c0268-q85
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q85
- calc1-notes-varberg-calculus-c0268-q83
- calc1-notes-varberg-calculus-c0268-q86
---

## Problem

Calculate $\int_a^b f(x)\,dx$, where $a$ and $b$ are the left and right end points for which $f$ is defined, by using the Interval Additive Property and the appropriate area formulas from plane geometry. Begin by graphing the given function.

$$f(x) = \begin{cases} 3x & \text{if } 0 \le x \le 1\\ 2(x-1)+2 & \text{if } 1 < x \le 2\end{cases}$$

## Hint

On $[0,1]$ the graph is a line through the origin, and on $[1,2]$ it is the line $y = 2x$.

## Solution

$$\int_0^2 f(x)\,dx = \int_0^1 3x\,dx + \int_1^2 2x\,dx.$$

The first piece is a triangle of area $\frac32$. The second is a trapezoid with parallel sides $2$ and $4$ and height $1$, of area $\frac{2+4}{2} = 3$. The total is

$$\frac32+3 = \boxed{\frac92}.$$
