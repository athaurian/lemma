---
id: calc1-notes-varberg-calculus-c0318-q089
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 8
question_label: '8'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q089.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 324)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

8. $\int_0^2 \frac{t^3}{2t^4+9}\,dt$

## Hint

The numerator is a constant multiple of the derivative of the denominator.

## Solution

With $u=2t^4+9$, $du=8t^3dt$:

$$\int_0^2 \frac{t^3}{2t^4+9}\,dt = \frac18\left[\ln(2t^4+9)\right]_0^2 = \boxed{\frac18\ln\frac{41}{9}} \approx 0.1895.$$
