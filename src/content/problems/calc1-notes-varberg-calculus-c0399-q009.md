---
id: calc1-notes-varberg-calculus-c0399-q009
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.4'
paper_slug: calc1-notes-varberg-calculus-c0399-7-4
question_number: 9
question_label: '9'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q009.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 399)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int \frac{\sqrt{4-x^2}}{x}\,dx$

## Hint

Substitute $x = 2\sin\theta$.

## Solution

Let $x = 2\sin\theta$, $dx = 2\cos\theta\,d\theta$. Then $\int \frac{2\cos\theta}{2\sin\theta}\,2\cos\theta\,d\theta = 2\int\frac{\cos^2\theta}{\sin\theta}\,d\theta = 2\int(\csc\theta-\sin\theta)\,d\theta = 2\ln|\csc\theta-\cot\theta|+2\cos\theta+C = \boxed{2\ln\frac{2-\sqrt{4-x^2}}{x}+\sqrt{4-x^2}+C}$.
