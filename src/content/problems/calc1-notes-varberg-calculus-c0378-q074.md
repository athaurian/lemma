---
id: calc1-notes-varberg-calculus-c0378-q074
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 16
question_label: '16'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q074.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\ln(2x^5)}{x^2}\,dx$

## Hint

Write $\ln(2x^5) = \ln 2 + 5\ln x$ and use parts on each term.

## Solution

Since $\ln(2x^5) = \ln 2 + 5\ln x$, and $\int\frac{\ln x}{x^2}dx = -\frac{\ln x+1}{x}$, we get $\int\frac{\ln(2x^5)}{x^2}dx = -\frac{\ln 2}{x} - \frac{5(\ln x+1)}{x} + C = \boxed{-\frac{\ln(2x^5)+5}{x} + C}$.
