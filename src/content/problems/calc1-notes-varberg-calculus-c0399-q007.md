---
id: calc1-notes-varberg-calculus-c0399-q007
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 7
question_label: '7'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q007.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int t(3t+2)^{3/2}\,dt$

## Hint

Substitute $u = 3t+2$.

## Solution

Let $u = 3t+2$, so $t = (u-2)/3$ and $dt = du/3$. Then $\frac{1}{9}\int (u-2)u^{3/2}\,du = \frac{1}{9}\left(\frac{2}{7}u^{7/2}-\frac{4}{5}u^{5/2}\right)+C = \boxed{\frac{2}{63}(3t+2)^{7/2}-\frac{4}{45}(3t+2)^{5/2}+C}$.
