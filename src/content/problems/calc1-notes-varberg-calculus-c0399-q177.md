---
id: calc1-notes-varberg-calculus-c0399-q177
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.8'
paper_slug: calc1-notes-varberg-calculus-c0399-7-8
question_number: 10
question_label: '10'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q177.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 424)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q176
- calc1-notes-varberg-calculus-c0399-q175
- calc1-notes-varberg-calculus-c0399-q174
- calc1-notes-varberg-calculus-c0399-q148
- calc1-notes-varberg-calculus-c0399-q079
- calc1-notes-varberg-calculus-c0399-q078
- calc1-notes-varberg-calculus-c0399-q077
- calc1-notes-varberg-calculus-c0399-q076
---

## Problem

$y^{\prime} = 2x-y+\frac{3}{2}$; $y(0) = 3$

## Hint

Write $y^{\prime}+y = 2x+\frac{3}{2}$ with integrating factor $e^x$.

## Solution

$(ye^x)^{\prime} = \left(2x+\frac{3}{2}\right)e^x$, so $ye^x = \left(2x-\frac{1}{2}\right)e^x+K$ and $y = 2x-\frac{1}{2}+Ke^{-x}$. From $y(0)=3$, $K=\frac{7}{2}$: $y = \boxed{2x-\frac{1}{2}+\frac{7}{2}e^{-x}}$.
