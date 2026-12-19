---
id: calc1-notes-varberg-calculus-c0378-q068
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 10
question_label: '10'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q068.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int t\sqrt[3]{2t+7}\,dt$

## Hint

Substitute $u = 2t+7$.

## Solution

Let $u = 2t+7$, so $t = (u-7)/2$ and $dt = du/2$. Then $\frac{1}{4}\int(u-7)u^{1/3}du = \frac{1}{4}\left(\frac{3u^{7/3}}{7} - \frac{21u^{4/3}}{4}\right) + C = \boxed{\frac{3(2t+7)^{7/3}}{28} - \frac{21(2t+7)^{4/3}}{16} + C}$.
