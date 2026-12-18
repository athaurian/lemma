---
id: calc1-notes-varberg-calculus-c0399-q156
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 11
question_label: '11'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q156.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q159
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q159
- calc1-notes-varberg-calculus-c0399-q158
- calc1-notes-varberg-calculus-c0399-q157
---

## Problem

$\frac{dy}{dx}-\frac{y}{x}=3x^3$; $y=3$ when $x=1$.

## Hint

Integrating factor $1/x$.

## Solution

Multiply by $1/x$: $(y/x)^{\prime} = 3x^2$, so $y/x = x^3+C$ and $y = x^4+Cx$. From $y(1)=3$, $C=2$, so $y = \boxed{x^4+2x}$.
