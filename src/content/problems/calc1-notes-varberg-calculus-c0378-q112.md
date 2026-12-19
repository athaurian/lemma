---
id: calc1-notes-varberg-calculus-c0378-q112
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 54
question_label: '54'
points: null
language: en
topics:
- integration-techniques
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q112.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int x^{\alpha}(\ln x)^2\,dx = \frac{x^{\alpha+1}(\ln x)^2}{\alpha+1} - \frac{2x^{\alpha+1}\ln x}{(\alpha+1)^2} + \frac{2x^{\alpha+1}}{(\alpha+1)^3} + C,\ \alpha \ne -1$

## Hint

Use the result of Problem 53 twice.

## Solution

With $u = \ln^2 x$, $dv = x^\alpha dx$: $\int x^\alpha\ln^2 x\,dx = \frac{x^{\alpha+1}\ln^2 x}{\alpha+1} - \frac{2}{\alpha+1}\int x^{\alpha}\ln x\,dx$. Substituting Problem 53's formula gives $\boxed{\frac{x^{\alpha+1}\ln^2 x}{\alpha+1} - \frac{2x^{\alpha+1}\ln x}{(\alpha+1)^2} + \frac{2x^{\alpha+1}}{(\alpha+1)^3} + C}$.
