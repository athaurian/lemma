---
id: calc1-notes-varberg-calculus-c0378-q031
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.1'
paper_slug: calc1-notes-varberg-calculus-c0378-7-1
question_number: 31
question_label: '31'
points: null
language: en
topics:
- indefinite-integrals
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q031.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 382)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\sec^3 x + e^{\sin x}}{\sec x}\,dx$

## Hint

Divide by $\sec x$ term by term.

## Solution

$\frac{\sec^3 x + e^{\sin x}}{\sec x} = \sec^2 x + e^{\sin x}\cos x$, so $\int\left(\sec^2 x + e^{\sin x}\cos x\right)dx = \boxed{\tan x + e^{\sin x} + C}$.
