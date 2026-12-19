---
id: calc1-notes-varberg-calculus-c0318-q097
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 16
question_label: '16'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q097.py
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

16. $\int_0^{2\pi/4} x\cos(x^2)e^{\sin x^2}\,dx$

## Hint

Substitute $u=\sin(x^2)$, so $du=2x\cos(x^2)\,dx$.

## Solution

With $u=\sin(x^2)$, $du=2x\cos(x^2)dx$:

$$\int_0^{2\pi/4} x\cos(x^2)e^{\sin x^2}dx = \frac12\left[e^{\sin x^2}\right]_0^{2\pi/4} = \boxed{\frac12\left(e^{\sin(\pi^2/4)}-1\right)} \approx 0.4334.$$
