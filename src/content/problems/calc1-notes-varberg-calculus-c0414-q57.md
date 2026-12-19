---
id: calc1-notes-varberg-calculus-c0414-q57
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 47
question_label: Sample Test Problem 47
points: null
language: en
topics:
- integral-applications
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q57.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
references:
- kind: problem
  id: calc1-notes-varberg-calculus-c0414-q56
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q273
---

## Problem

If the region given in Problem 46 is rotated about the $y$-axis, find the volume of the solid.

## Hint

Use cylindrical shells, $V = 2\pi\int_0^3 x\,y\,dx$, with partial fractions for $\frac{x}{(x+2)(x+3)}$.

## Solution

With shells,
$$V = 2\pi\int_0^3 \frac{x}{x^2+5x+6}\,dx.$$
Since
$$\frac{x}{(x+2)(x+3)} = -\frac{2}{x+2} + \frac{3}{x+3},$$
the integral is
$$\left[-2\ln(x+2) + 3\ln(x+3)\right]_0^3 = -2\ln\frac{5}{2} + 3\ln 2 = 5\ln 2 - 2\ln 5 = \ln\frac{32}{25}.$$
So
$$V = \boxed{2\pi\ln\frac{32}{25}} \approx 1.551.$$
