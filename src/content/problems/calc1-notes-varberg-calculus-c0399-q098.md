---
id: calc1-notes-varberg-calculus-c0399-q098
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 9
question_label: '9'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q098.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 414)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^5 x\sqrt{x+2}\,dx$

## Hint

Substitute $u = x+2$.

## Solution

With $u = x+2$, $x = u-2$: $\int_2^7 (u-2)u^{1/2}du = \left[\frac{2}{5}u^{5/2}-\frac{4}{3}u^{3/2}\right]_2^7 = \boxed{\frac{2}{5}(7^{5/2}-2^{5/2})-\frac{4}{3}(7^{3/2}-2^{3/2})}$.
