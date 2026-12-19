---
id: calc1-notes-varberg-calculus-c0399-q154
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 9
question_label: '9'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q154.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$y^{\prime}+yf(x)=f(x)$

## Hint

Integrating factor $e^{\int f(x)dx}$.

## Solution

Multiply by $e^{\int f\,dx}$: $\left(ye^{\int f\,dx}\right)^{\prime} = f(x)e^{\int f\,dx}$, so $ye^{\int f\,dx} = e^{\int f\,dx}+C$ and $y = \boxed{1+Ce^{-\int f(x)dx}}$.
