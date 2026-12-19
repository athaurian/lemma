---
id: calc1-notes-varberg-calculus-c0378-q054
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 54
question_label: '54'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q054.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\tan x}{\sqrt{\sec^2 x - 4}}\,dx$

## Hint

Substitute $u = \sec x$.

## Solution

Let $u = \sec x$, so $du = \sec x\tan x\,dx$ and $\tan x\,dx = \frac{du}{u}$. Then $\int\frac{\tan x}{\sqrt{\sec^2 x-4}}\,dx = \int\frac{du}{u\sqrt{u^2-4}} = \boxed{\frac{1}{2}\sec^{-1}\frac{\sec x}{2} + C}$.
