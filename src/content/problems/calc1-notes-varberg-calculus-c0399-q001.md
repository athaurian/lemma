---
id: calc1-notes-varberg-calculus-c0399-q001
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 1
question_label: '1'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q001.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x\sqrt{x+1}\,dx$

## Hint

Substitute $u = x+1$ and split the power.

## Solution

Let $u = x+1$, so $x = u-1$ and $dx = du$. Then $\int (u-1)u^{1/2}\,du = \int (u^{3/2}-u^{1/2})\,du = \frac{2}{5}u^{5/2}-\frac{2}{3}u^{3/2}+C = \boxed{\frac{2}{5}(x+1)^{5/2}-\frac{2}{3}(x+1)^{3/2}+C}$.
