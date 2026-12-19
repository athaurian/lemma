---
id: calc1-notes-varberg-calculus-c0378-q083
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 25
question_label: '25'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q083.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^5\sqrt{x^3+4}\,dx$

## Hint

Substitute $u = x^3+4$.

## Solution

Let $u = x^3+4$, so $x^3 = u-4$ and $3x^2 dx = du$, with $x^5 dx = x^3\cdot x^2 dx = (u-4)\frac{du}{3}$. Then $\frac{1}{3}\int(u-4)u^{1/2}du = \frac{2}{5}u^{5/2}\cdot\frac{1}{3} - \frac{8}{9}u^{3/2} + C = \boxed{\frac{2(x^3+4)^{5/2}}{15} - \frac{8(x^3+4)^{3/2}}{9} + C}$.
