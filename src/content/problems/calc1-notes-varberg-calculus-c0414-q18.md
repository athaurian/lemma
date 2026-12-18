---
id: calc1-notes-varberg-calculus-c0414-q18
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Chapter 7 Review Sample Test'
paper_slug: calc1-notes-varberg-calculus-c0414-sample-test
question_number: 8
question_label: Sample Test Problem 8
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0414-q18.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 427)
rubric_files: []
has_diagram: false
duplicate_of: calc1-notes-varberg-calculus-c0414-q23
also_appeared_in:
- calc1-notes-varberg-calculus-c0414-q23
---

## Problem

$$\int_0^{3/2} \frac{dy}{\sqrt{2y+1}}$$

## Hint

Substitute $u = 2y+1$.

## Solution

Let $u = 2y+1$, $du = 2\,dy$. When $y=0$, $u=1$. When $y=3/2$, $u=4$. Then
$$\int_0^{3/2} \frac{dy}{\sqrt{2y+1}} = \frac{1}{2}\int_1^4 u^{-1/2}\,du = \Bigl[\sqrt{u}\Bigr]_1^4 = 2-1 = \boxed{1}.$$
