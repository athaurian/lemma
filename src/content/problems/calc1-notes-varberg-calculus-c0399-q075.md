---
id: calc1-notes-varberg-calculus-c0399-q075
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 40
question_label: '40'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q075.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_1^5 \frac{3x+13}{x^2+4x+3}\,dx$

## Hint

Factor $x^2+4x+3 = (x+1)(x+3)$.

## Solution

$\frac{3x+13}{(x+1)(x+3)} = \frac{5}{x+1}-\frac{2}{x+3}$, so the integral is $\left[5\ln|x+1|-2\ln|x+3|\right]_1^5 = \boxed{5\ln 3-2\ln 2}$.
