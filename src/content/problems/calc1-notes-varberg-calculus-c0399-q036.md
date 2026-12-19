---
id: calc1-notes-varberg-calculus-c0399-q036
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 1
question_label: '1'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q036.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{dx}{x(x+1)}$

## Hint

Decompose $\frac{1}{x(x+1)} = \frac{1}{x}-\frac{1}{x+1}$.

## Solution

$\frac{1}{x(x+1)} = \frac{1}{x}-\frac{1}{x+1}$, so $\int\left(\frac{1}{x}-\frac{1}{x+1}\right)dx = \ln|x|-\ln|x+1|+C = \boxed{\ln\left|\frac{x}{x+1}\right|+C}$.
