---
id: calc1-notes-varberg-calculus-c0378-q084
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 26
question_label: '26'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q084.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^{13}\sqrt{x^7+1}\,dx$

## Hint

Substitute $u = x^7+1$.

## Solution

Let $u = x^7+1$, so $x^7 = u-1$ and $7x^6 dx = du$, with $x^{13}dx = x^7\cdot x^6 dx = (u-1)\frac{du}{7}$. Then $\frac{1}{7}\int(u-1)u^{1/2}du = \frac{2(u)^{5/2}}{35} - \frac{2u^{3/2}}{21} + C = \boxed{\frac{2(x^7+1)^{5/2}}{35} - \frac{2(x^7+1)^{3/2}}{21} + C}$.
