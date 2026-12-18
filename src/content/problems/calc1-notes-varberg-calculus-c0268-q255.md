---
id: calc1-notes-varberg-calculus-c0268-q255
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg Calculus - Chapter 5, Problem Set 5.5
paper_slug: calc1-notes-varberg-calculus-c0268-ps55
question_number: 4
question_label: '4'
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0268-q255.py
source_files:
- Library/Dale Varberg/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 311 / book p. 306)
duplicate_of: calc1-notes-varberg-calculus-c0268-q254
also_appeared_in:
- calc1-notes-varberg-calculus-c0268-q254
---

## Problem

Find the average value of the function on the given interval.

$$f(x) = \frac{x^2}{2x^3+16},\quad [0,2]$$

## Hint

Substitute $u = 2x^3+16$, so $du = 6x^2dx$.

## Solution

$$\frac{1}{2}\int_0^2\frac{x^2}{2x^3+16}dx = \frac12\cdot\frac16\left[\ln\left(2x^3+16\right)\right]_0^2 = \frac{1}{12}\ln\frac{32}{16} = \boxed{\frac{\ln 2}{12}} \approx 0.058.$$
