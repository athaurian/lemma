---
id: calc1-notes-varberg-calculus-c0378-q111
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 53
question_label: '53'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q111.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^{\alpha}\ln x\,dx = \frac{x^{\alpha+1}}{\alpha+1}\ln x - \frac{x^{\alpha+1}}{(\alpha+1)^2} + C,\ \alpha \ne -1$

## Hint

Parts with $u = \ln x$, $dv = x^\alpha dx$.

## Solution

With $u = \ln x$, $dv = x^{\alpha}dx$: $du = dx/x$, $v = \frac{x^{\alpha+1}}{\alpha+1}$, so $\int x^{\alpha}\ln x\,dx = \frac{x^{\alpha+1}\ln x}{\alpha+1} - \frac{1}{\alpha+1}\int x^{\alpha}dx = \boxed{\frac{x^{\alpha+1}\ln x}{\alpha+1} - \frac{x^{\alpha+1}}{(\alpha+1)^2} + C}$.
