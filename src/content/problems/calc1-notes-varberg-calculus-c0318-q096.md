---
id: calc1-notes-varberg-calculus-c0318-q096
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 15
question_label: '15'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q096.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

15. $\int_0^1 e^x\sin(e^x)\,dx$

## Hint

Substitute $u=e^x$.

## Solution

With $u=e^x$, $du=e^xdx$:

$$\int_0^1 e^x\sin(e^x)dx = \int_1^e \sin u\,du = \left[-\cos u\right]_1^e = \boxed{\cos 1-\cos e} \approx 1.4520.$$
