---
id: calc1-notes-varberg-calculus-c0318-q005
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 5
question_label: '5'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q005.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q010
- calc1-notes-varberg-calculus-c0318-q009
- calc1-notes-varberg-calculus-c0318-q008
- calc1-notes-varberg-calculus-c0318-q007
- calc1-notes-varberg-calculus-c0318-q006
duplicate_of: calc1-notes-varberg-calculus-c0318-q010
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

**In Problems 1-6.** In Problems 1-6, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) Trapezoidal Rule, (4) Parabolic Rule with $n = 8$ to approximate the definite integral. Then use the Second Fundamental Theorem of Calculus to find the exact value of each integral.

1. $\int_1^3 \frac{1}{x^2}\,dx$

## Hint

Use $h = 2/8 = 1/4$ (for Problems 1-2, 3-4, 5-6 the interval length is 2, 2, 3 respectively) and evaluate the integrand at the grid points.

## Solution

With $n = 8$ grid points, the four methods give:

| Method | $n = 8$ |
| --- | --- |
| Left Riemann sum | 0.787684 |
| Right Riemann sum | 0.565462 |
| Trapezoidal Rule | 0.676573 |
| Parabolic Rule | 0.667098 |

Using the Second Fundamental Theorem of Calculus,

$$\int_1^3 x^{-2}\,dx = \left[-\frac{1}{x}\right]_1^3 = -\frac{1}{3} + 1 = \boxed{\frac{2}{3}} \approx 0.666667$$

The Parabolic Rule is the most accurate, as expected, since its error term carries $n^4$.
