---
id: calc1-slides-07-integral-tentu-q14
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: slides
assessment_title: Slides Calculus 1 - 07 Integral Tentu
paper_slug: calc1-slides-07-integral-tentu
question_number: 14
question_label: Latihan 2
points: null
language: id
topics:
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-slides-07-integral-tentu-q14.py
source_files:
- calc_01/slides/07_integral_tentu.pdf (p. 41)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q51
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q51
- calc1-slides-06-q30
- calc1-slides-06-q29
---

## Problem

$$\int_1^3 \frac{x^2+1}{x^2+3x}\,dx$$

## Hint

The denominator factors as $x(x+3)$. Do polynomial division first, then split the remaining fraction into partial fractions.

## Solution

Since $x^2+3x = x(x+3)$,

$$\frac{x^2+1}{x^2+3x} = 1 + \frac{1-3x}{x(x+3)}.$$

Write $\frac{1-3x}{x(x+3)} = \frac{A}{x} + \frac{B}{x+3}$. Then $1-3x = A(x+3) + Bx$, so $A+B = -3$ and $3A = 1$, that is $A = \frac{1}{3}$ and $B = -\frac{10}{3}$. Integrating term by term,

$$\int_1^3 \frac{x^2+1}{x^2+3x}\,dx = \left[x + \frac{1}{3}\ln x - \frac{10}{3}\ln(x+3)\right]_1^3.$$

Evaluating,

$$= \left(3 + \frac{1}{3}\ln 3 - \frac{10}{3}\ln 6\right) - \left(1 + 0 - \frac{10}{3}\ln 4\right) = \boxed{2 + \frac{1}{3}\ln 3 + \frac{10}{3}\ln\frac{2}{3}}.$$
