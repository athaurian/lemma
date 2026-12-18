---
id: calc1-notes-varberg-calculus-c0399-q158
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 13
question_label: '13'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q158.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q159
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q159
- calc1-notes-varberg-calculus-c0399-q157
- calc1-notes-varberg-calculus-c0399-q156
---

## Problem

$xy^{\prime}+(1+x)y=e^{-x}$; $y=0$ when $x=1$.

## Hint

Divide by $x$ and use the integrating factor $xe^x$.

## Solution

$y^{\prime}+\left(1+\frac{1}{x}\right)y = \frac{e^{-x}}{x}$, and the integrating factor is $xe^x$: $(xe^xy)^{\prime} = 1$, so $xe^xy = x+C$ and $y = e^{-x}\left(1+\frac{C}{x}\right)$. From $y(1)=0$, $C=-1$, so $y = \boxed{e^{-x}\left(1-\frac{1}{x}\right)}$.
