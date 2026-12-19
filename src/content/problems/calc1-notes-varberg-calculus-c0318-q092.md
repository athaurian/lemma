---
id: calc1-notes-varberg-calculus-c0318-q092
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 11
question_label: '11'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q092.py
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

11. $\int (x+1)\sin(x^2+2x+3)\,dx$

## Hint

The derivative of $x^2+2x+3$ is $2(x+1)$.

## Solution

With $u=x^2+2x+3$, $du=2(x+1)dx$:

$$\int (x+1)\sin(x^2+2x+3)\,dx = \boxed{-\frac12\cos(x^2+2x+3)+C}.$$
