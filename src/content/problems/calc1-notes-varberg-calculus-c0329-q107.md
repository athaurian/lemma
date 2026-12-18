---
id: calc1-notes-varberg-calculus-c0329-q107
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 14
question_label: 6.4 Exercise 14
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q107.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q106
---

## Problem

Use a $y$-integration to find the length of the segment of the line $2y - 2x + 3 = 0$ between $y = 1$ and $y = 3$. Check by using the distance formula.

## Hint

Solve for $x = y + \frac32$, so $dx/dy = 1$.

## Solution

From $2y - 2x + 3 = 0$ we get $x = y + \frac32$ and $\frac{dx}{dy} = 1$, so
$$L = \int_1^3 \sqrt{1 + 1}\,dy = \boxed{2\sqrt2}.$$
Check: the endpoints are $\left(-\frac12, 1\right)$ and $\left(\frac32, 3\right)$, distance $\sqrt{2^2 + 2^2} = 2\sqrt2$.
