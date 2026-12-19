---
id: calc1-notes-varberg-calculus-c0399-q153
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 8
question_label: '8'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q153.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$y^{\prime}+\frac{2y}{x+1}=(x+1)^3$

## Hint

Integrating factor $e^{\int 2/(x+1)dx} = (x+1)^2$.

## Solution

Multiply by $(x+1)^2$: $\left((x+1)^2y\right)^{\prime} = (x+1)^5$, so $(x+1)^2y = \frac{(x+1)^6}{6}+C$ and $y = \boxed{\frac{(x+1)^4}{6}+\frac{C}{(x+1)^2}}$.
