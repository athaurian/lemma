---
id: calc1-notes-varberg-calculus-c0399-q157
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 12
question_label: '12'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q157.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q159
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q159
- calc1-notes-varberg-calculus-c0399-q158
- calc1-notes-varberg-calculus-c0399-q156
---

## Problem

$y^{\prime}=e^{2x}-3y$; $y=1$ when $x=0$.

## Hint

Write $y^{\prime}+3y = e^{2x}$ with integrating factor $e^{3x}$.

## Solution

Multiply by $e^{3x}$: $(ye^{3x})^{\prime} = e^{5x}$, so $ye^{3x} = \frac{e^{5x}}{5}+C$ and $y = \frac{e^{2x}}{5}+Ce^{-3x}$. From $y(0)=1$, $C=\frac{4}{5}$, so $y = \boxed{\frac{e^{2x}}{5}+\frac{4e^{-3x}}{5}}$.
