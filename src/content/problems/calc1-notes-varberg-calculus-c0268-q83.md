---
id: calc1-notes-varberg-calculus-c0268-q83
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.2
paper_slug: calc1-notes-varberg-calculus-c0268-ps52
question_number: 17
question_label: '17'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 284 / book p. 279)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 809, answers to odd-numbered problems)
duplicate_of: calc1-notes-varberg-calculus-c0268-q85
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q85
- calc1-notes-varberg-calculus-c0268-q86
- calc1-notes-varberg-calculus-c0268-q84
---

## Problem

Calculate $\int_a^b f(x)\,dx$, where $a$ and $b$ are the left and right end points for which $f$ is defined, by using the Interval Additive Property and the appropriate area formulas from plane geometry. Begin by graphing the given function.

$$f(x) = \begin{cases} 2x & \text{if } 0 \le x \le 1\\ 2 & \text{if } 1 < x \le 2\\ x & \text{if } 2 < x \le 5\end{cases}$$

## Hint

Split at $x = 1$ and $x = 2$ and read each piece as an area of a triangle, rectangle or trapezoid.

## Solution

$$\int_0^5 f(x)\,dx = \int_0^1 2x\,dx + \int_1^2 2\,dx + \int_2^5 x\,dx.$$

The first piece is a triangle of area $1$, the second a rectangle of area $2$, and the third a trapezoid of area $\frac{(2+5)\cdot 3}{2} = \frac{21}{2}$. The total is

$$1+2+\frac{21}{2} = \boxed{\frac{27}{2}}.$$

## Rubric Notes

Official answer key: $\frac{27}{2}$.
