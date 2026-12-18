---
id: calc1-notes-varberg-calculus-c0268-q85
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.2
paper_slug: calc1-notes-varberg-calculus-c0268-ps52
question_number: 19
question_label: '19'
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
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q83
- calc1-notes-varberg-calculus-c0268-q86
- calc1-notes-varberg-calculus-c0268-q84
---

## Problem

Calculate $\int_a^b f(x)\,dx$, where $a$ and $b$ are the left and right end points for which $f$ is defined, by using the Interval Additive Property and the appropriate area formulas from plane geometry. Begin by graphing the given function.

$$f(x) = \begin{cases} \sqrt{1-x^2} & \text{if } 0 \le x \le 1\\ x-1 & \text{if } 1 < x \le 2\end{cases}$$

## Hint

The first piece is a quarter of the unit circle, the second a triangle.

## Solution

$$\int_0^2 f(x)\,dx = \int_0^1 \sqrt{1-x^2}\,dx + \int_1^2 (x-1)\,dx.$$

The first integral is the area of a quarter of the unit circle, $\frac{\pi}{4}$. The second is the area of a right triangle with legs $1$ and $1$, $\frac12$. The total is

$$\boxed{\frac{\pi}{4}+\frac12}.$$

## Rubric Notes

Official answer key: $\frac12+\frac{\pi}{4}$.
