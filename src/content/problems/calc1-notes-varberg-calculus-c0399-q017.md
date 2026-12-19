---
id: calc1-notes-varberg-calculus-c0399-q017
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 17
question_label: '17'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q017.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dx}{\sqrt{x^2+2x+5}}$

## Hint

Complete the square: $x^2+2x+5 = (x+1)^2+4$.

## Solution

With $u = x+1$, $\int\frac{du}{\sqrt{u^2+4}} = \ln\left|u+\sqrt{u^2+4}\right|+C = \boxed{\ln\left|x+1+\sqrt{x^2+2x+5}\right|+C}$.
