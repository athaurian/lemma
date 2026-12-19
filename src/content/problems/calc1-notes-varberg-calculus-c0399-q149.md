---
id: calc1-notes-varberg-calculus-c0399-q149
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.7'
paper_slug: calc1-notes-varberg-calculus-c0399-7-7
question_number: 4
question_label: '4'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q149.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 419)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$y^{\prime}+y\tan x=\sec x$

## Hint

The integrating factor is $e^{\int\tan x\,dx} = \sec x$.

## Solution

Multiply by $\sec x$: $(y\sec x)^{\prime} = \sec^2x$, so $y\sec x = \tan x+C$ and $y = \boxed{\sin x+C\cos x}$.
