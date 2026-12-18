---
id: calc1-notes-varberg-calculus-c0414-q22
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 12
question_label: Sample Test Problem 12
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q22.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-af-lecture-notes-integral-tak-tentu-teknik-integral-q16
---

## Problem

$$\int x^2e^x\,dx$$

## Hint

Integrate by parts twice.

## Solution

By parts with $u = x^2$, $dv = e^x dx$,
$$\int x^2e^x\,dx = x^2e^x - 2\int xe^x\,dx.$$
By parts again on $\int xe^x dx = xe^x - e^x$,
$$\int x^2e^x\,dx = x^2e^x - 2(xe^x - e^x) + C = \boxed{e^x(x^2-2x+2) + C}.$$
