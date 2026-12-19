---
id: calc1-notes-varberg-calculus-c0399-q058
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 23
question_label: '23'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q058.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 406)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{3x+2}{x^3+3x^2+3x+1}\,dx$

## Hint

Note $x^3+3x^2+3x+1 = (x+1)^3$ and substitute $u = x+1$.

## Solution

With $u = x+1$, $3x+2 = 3u-1$ and the integral is $\int\left(\frac{3}{u^2}-\frac{1}{u^3}\right)du = -\frac{3}{u}+\frac{1}{2u^2}+C = \boxed{-\frac{3}{x+1}+\frac{1}{2(x+1)^2}+C}$.
