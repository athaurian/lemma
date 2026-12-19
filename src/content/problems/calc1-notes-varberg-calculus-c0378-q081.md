---
id: calc1-notes-varberg-calculus-c0378-q081
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 23
question_label: '23'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q081.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_{\pi/6}^{\pi/2} x\csc^2 x\,dx$

## Hint

Parts with $u = x$, $dv = \csc^2 x\,dx$.

## Solution

With $u = x$, $dv = \csc^2 x\,dx$: $du = dx$, $v = -\cot x$, so $\int x\csc^2 x\,dx = -x\cot x + \ln|\sin x| + C$. Hence $\left[-x\cot x + \ln\sin x\right]_{\pi/6}^{\pi/2} = \boxed{\frac{\pi\sqrt{3}}{6} + \ln 2}$.
