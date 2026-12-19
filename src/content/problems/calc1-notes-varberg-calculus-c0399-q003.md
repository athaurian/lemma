---
id: calc1-notes-varberg-calculus-c0399-q003
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 3
question_label: '3'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q003.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{t\,dt}{\sqrt{3t+4}}$

## Hint

Substitute $u = 3t+4$.

## Solution

Let $u = 3t+4$, so $t = (u-4)/3$ and $dt = du/3$. Then $\frac{1}{9}\int (u-4)u^{-1/2}\,du = \frac{1}{9}\left(\frac{2}{3}u^{3/2}-8u^{1/2}\right)+C = \boxed{\frac{2}{27}(3t+4)^{3/2}-\frac{8}{9}\sqrt{3t+4}+C}$.
