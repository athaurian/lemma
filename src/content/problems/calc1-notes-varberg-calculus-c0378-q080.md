---
id: calc1-notes-varberg-calculus-c0378-q080
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 22
question_label: '22'
points: null
language: en
topics:
- integration-techniques
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q080.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int t^5\ln(t^7)\,dt$

## Hint

Use $\ln(t^7) = 7\ln t$, then parts.

## Solution

$\ln(t^7) = 7\ln t$, so $7\int t^5\ln t\,dt = 7\left(\frac{t^6\ln t}{6} - \frac{t^6}{36}\right) + C = \boxed{\frac{t^6(6\ln(t^7)-7)}{36} + C}$.
