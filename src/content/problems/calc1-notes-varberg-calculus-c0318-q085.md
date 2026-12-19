---
id: calc1-notes-varberg-calculus-c0318-q085
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 4
question_label: '4'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q085.py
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

4. $\int_4^9 y\sqrt{y^2-4}\,dy$

## Hint

Substitute $u=y^2-4$, so $du=2y\,dy$.

## Solution

With $u=y^2-4$, $du=2y\,dy$:

$$\int y\sqrt{y^2-4}\,dy = \frac12\int u^{1/2}du = \frac13 u^{3/2} = \frac13(y^2-4)^{3/2}.$$

Hence

$$\int_4^9 = \frac13\left[77^{3/2}-12^{3/2}\right] = \boxed{\frac{77\sqrt{77}}{3}-8\sqrt3} \approx 211.37.$$
