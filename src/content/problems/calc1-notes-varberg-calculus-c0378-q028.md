---
id: calc1-notes-varberg-calculus-c0378-q028
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 28
question_label: '28'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q028.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\sin(4t-1)}{1-\sin^2(4t-1)}\,dt$

## Hint

The denominator is $\cos^2(4t-1)$, then substitute $u = 4t-1$.

## Solution

Since $1-\sin^2(4t-1) = \cos^2(4t-1)$, the integrand is $\tan(4t-1)\sec(4t-1)$. With $u = 4t-1$, $du = 4\,dt$, so $\int\tan u\,\sec u\,\frac{du}{4} = \boxed{\frac{\sec(4t-1)}{4} + C}$.
