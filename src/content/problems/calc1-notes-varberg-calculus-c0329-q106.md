---
id: calc1-notes-varberg-calculus-c0329-q106
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - Problem Set 6.4 - Length of a Plane Curve
paper_slug: calc1-notes-varberg-calculus-c0329
question_number: 13
question_label: 6.4 Exercise 13
points: null
language: en
topics:
- integral-applications
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0329-q106.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 353)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: calc1-notes-varberg-calculus-c0329-q107
also_appeared_in:
- calc1-notes-varberg-calculus-c0329-q107
---

## Problem

Use an $x$-integration to find the length of the segment of the line $y = 2x + 3$ between $x = 1$ and $x = 3$. Check by using the distance formula.

## Hint

$y' = 2$, so the integrand is $\sqrt5$.

## Solution

$y' = 2$, so
$$L = \int_1^3 \sqrt{1 + 4}\,dx = \boxed{2\sqrt5}.$$
Check: the endpoints are $(1,5)$ and $(3,9)$, and the distance formula gives $\sqrt{(3-1)^2 + (9-5)^2} = \sqrt{4 + 16} = 2\sqrt5$.
