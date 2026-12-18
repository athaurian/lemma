---
id: calc1-notes-varberg-calculus-c0318-q007
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals - Problem Set 5.6 (Numerical Integration)
paper_slug: varberg-calculus-5-6
question_number: 7
question_label: '7'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q007.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q010
- calc1-notes-varberg-calculus-c0318-q009
- calc1-notes-varberg-calculus-c0318-q008
- calc1-notes-varberg-calculus-c0318-q006
- calc1-notes-varberg-calculus-c0318-q005
duplicate_of: calc1-notes-varberg-calculus-c0318-q010
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

**In Problems 1-6.** In Problems 1-6, use the methods of (1) left Riemann sum, (2) right Riemann sum, (3) Trapezoidal Rule, (4) Parabolic Rule with $n = 8$ to approximate the definite integral. Then use the Second Fundamental Theorem of Calculus to find the exact value of each integral.

3. $\int_0^2 \sqrt{x}\,dx$

## Hint

Use $h = 2/8 = 1/4$ (for Problems 1-2, 3-4, 5-6 the interval length is 2, 2, 3 respectively) and evaluate the integrand at the grid points.

## Solution

With $n = 8$ grid points, the four methods give:

| Method | $n = 8$ |
| --- | --- |
| Left Riemann sum | 1.684697 |
| Right Riemann sum | 2.038250 |
| Trapezoidal Rule | 1.861473 |
| Parabolic Rule | 1.875471 |

Using the Second Fundamental Theorem of Calculus,

$$\int_0^2 x^{1/2}\,dx = \left[\frac{2}{3}x^{3/2}\right]_0^2 = \boxed{\frac{4\sqrt{2}}{3}} \approx 1.885618$$

The Parabolic Rule is the most accurate, as expected, since its error term carries $n^4$.
