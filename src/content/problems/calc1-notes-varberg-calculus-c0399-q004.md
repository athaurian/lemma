---
id: calc1-notes-varberg-calculus-c0399-q004
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 4
question_label: '4'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q004.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{x^2+3x}{\sqrt{x+4}}\,dx$

## Hint

Substitute $u = x+4$ and expand.

## Solution

Let $u = x+4$, so $x = u-4$. Then $x^2+3x = (u-4)^2+3(u-4) = u^2-5u+4$ and the integral is $\int (u^{3/2}-5u^{1/2}+4u^{-1/2})\,du = \frac{2}{5}u^{5/2}-\frac{10}{3}u^{3/2}+8u^{1/2}+C$, that is, $\boxed{\frac{2}{5}(x+4)^{5/2}-\frac{10}{3}(x+4)^{3/2}+8\sqrt{x+4}+C}$.
