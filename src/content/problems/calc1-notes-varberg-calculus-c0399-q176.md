---
id: calc1-notes-varberg-calculus-c0399-q176
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 9
question_label: '9'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q176.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q177
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q177
- calc1-notes-varberg-calculus-c0399-q175
- calc1-notes-varberg-calculus-c0399-q174
- calc1-notes-varberg-calculus-c0399-q148
- calc1-notes-varberg-calculus-c0399-q079
- calc1-notes-varberg-calculus-c0399-q078
- calc1-notes-varberg-calculus-c0399-q077
- calc1-notes-varberg-calculus-c0399-q076
---

## Problem

$y^{\prime} = x-y+2$; $y(0) = 4$

## Hint

Write $y^{\prime}+y = x+2$ and use the integrating factor $e^x$.

## Solution

$(ye^x)^{\prime} = (x+2)e^x$, so $ye^x = (x+1)e^x+K$ and $y = x+1+Ke^{-x}$. From $y(0)=4$, $K=3$: $y = \boxed{x+1+3e^{-x}}$.
