---
id: calc1-notes-varberg-calculus-c0268-q254
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.5
paper_slug: calc1-notes-varberg-calculus-c0268-ps55
question_number: 3
question_label: '3'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: rubric-verified
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)
rubric_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 810, answers to odd-numbered problems)
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q255
---

## Problem

Find the average value of the function on the given interval.

$$f(x) = \frac{x}{2x^2+16},\quad [0,3]$$

## Hint

Substitute $u = 2x^2+16$, so $du = 4x\,dx$.

## Solution

$$\frac{1}{3}\int_0^3\frac{x}{2x^2+16}dx = \frac13\cdot\frac14\left[\ln\left(2x^2+16\right)\right]_0^3 = \frac{1}{12}\ln\frac{34}{16} = \boxed{\frac{1}{12}\ln\frac{17}{8}} \approx 0.063.$$

## Rubric Notes

Official answer key: $\frac13$.

[Verification Note: The key prints $\frac13$, but the integral of $\frac{x}{2x^2+16}$ over $[0,3]$ is $\frac14\ln\frac{17}{8} \approx 0.188$, whose average is about $0.063$. The key value does not match the printed integrand.]
