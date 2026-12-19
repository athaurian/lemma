---
id: calc1-notes-varberg-calculus-c0318-q090
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 9
question_label: '9'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q090.py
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

9. $\int_1^2 t^4(t^5+5)^{2/3}\,dt$

## Hint

Substitute $u=t^5+5$, $du=5t^4dt$.

## Solution

With $u=t^5+5$:

$$\int_1^2 t^4(t^5+5)^{2/3}dt = \frac15\cdot\frac35\left[(t^5+5)^{5/3}\right]_1^2 = \boxed{\frac{3}{25}\left(37^{5/3}-6^{5/3}\right)} \approx 46.92.$$
