---
id: calc1-notes-varberg-calculus-c0399-q121
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 32
question_label: '32'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q121.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^1 \operatorname{sech}\sqrt[3]{x}\,dx$

## Hint

No elementary antiderivative: evaluate numerically (a CAS exercise).

## Solution

The substitution $u = \sqrt[3]{x}$ gives $3\int_0^1 u^2\operatorname{sech}u\,du$, which has no elementary antiderivative. Numerically, $\int_0^1\operatorname{sech}\sqrt[3]{x}\,dx \approx \boxed{0.7680}$.
