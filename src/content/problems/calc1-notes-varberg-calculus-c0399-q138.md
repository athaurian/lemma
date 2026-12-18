---
id: calc1-notes-varberg-calculus-c0399-q138
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 49
question_label: '49'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q138.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0431-q178
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q178
---

## Problem

Find $c$ so that $\int_0^c \frac{1}{3\sqrt{2\pi}}x^{3/2}e^{-x/2}\,dx = 0.90$.

## Hint

This is a chi-square density with 5 degrees of freedom.

## Solution

The integrand is the $\chi^2$ density with 5 degrees of freedom, so $c = \chi^2_{0.90,5}$ is found numerically: $c\approx \boxed{9.236}$.
