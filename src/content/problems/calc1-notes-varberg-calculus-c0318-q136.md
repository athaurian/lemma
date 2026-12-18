---
id: calc1-notes-varberg-calculus-c0318-q136
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 6 - Review & Preview Problems
paper_slug: varberg-calculus-6-review-preview
question_number: 14
question_label: '14'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q136.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 327)
rubric_files: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0318-q135
- calc1-notes-varberg-calculus-c0318-q134
- calc1-notes-varberg-calculus-c0318-q133
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Evaluate each of the following definite integrals.

14. $\int_1^9\sqrt{1+\frac{x}{4}}\,dx$

## Hint

Substitute $u=1+x/4$, $du=dx/4$.

## Solution

With $u=1+\frac x4$, $dx=4\,du$:

$$\int_1^9\sqrt{1+\frac x4}\,dx = 4\int_{5/4}^{13/4}u^{1/2}du = \frac{8}{3}\left[u^{3/2}\right]_{5/4}^{13/4} = \boxed{\frac{13\sqrt{13}-5\sqrt5}{3}} \approx 11.90.$$
