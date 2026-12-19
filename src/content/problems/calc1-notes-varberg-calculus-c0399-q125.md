---
id: calc1-notes-varberg-calculus-c0399-q125
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.6'
paper_slug: calc1-notes-varberg-calculus-c0399-7-6
question_number: 36
question_label: '36'
points: null
language: en
topics:
- integration-techniques
- indefinite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0399-q125.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_0^3 x^4e^{-x^2/2}\,dx$

## Hint

Integrate by parts with $u = x^3$, $dv = xe^{-x^2/2}dx$.

## Solution

Write $x^4e^{-x^2/2} = x^3\cdot xe^{-x^2/2}$. By parts, $\int x^4e^{-x^2/2}dx = -x^3e^{-x^2/2}+3\int x^2e^{-x^2/2}dx$, and $\int x^2e^{-x^2/2}dx = -xe^{-x^2/2}+\frac{\sqrt{2\pi}}{2}\operatorname{erf}\frac{x}{\sqrt2}$. Hence the definite integral is $\boxed{-36e^{-9/2}+\frac{3\sqrt{2\pi}}{2}\operatorname{erf}\frac{3\sqrt2}{2}} \approx 3.350$.
