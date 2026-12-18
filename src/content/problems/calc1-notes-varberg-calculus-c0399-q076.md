---
id: calc1-notes-varberg-calculus-c0399-q076
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.5'
paper_slug: calc1-notes-varberg-calculus-c0399-7-5
question_number: 41
question_label: '41'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q076.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 407)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0399-q177
also_appeared_in:
- calc1-notes-varberg-calculus-c0399-q177
- calc1-notes-varberg-calculus-c0399-q176
- calc1-notes-varberg-calculus-c0399-q175
- calc1-notes-varberg-calculus-c0399-q174
- calc1-notes-varberg-calculus-c0399-q148
- calc1-notes-varberg-calculus-c0399-q079
- calc1-notes-varberg-calculus-c0399-q078
- calc1-notes-varberg-calculus-c0399-q077
---

## Problem

$y' = y(1-y)$, $y(0) = 0.5$

## Hint

This is the logistic equation with $k=1$ and capacity $L=1$, then evaluate at $t=3$.

## Solution

Here $L=1$ and $k=1$, so $y = \frac{1}{1+\left(\frac{1-0.5}{0.5}\right)e^{-t}} = \frac{1}{1+e^{-t}}$. At $t=3$, $y = \boxed{\frac{1}{1+e^{-3}}} \approx 0.953$.
