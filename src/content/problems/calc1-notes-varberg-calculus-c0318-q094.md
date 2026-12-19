---
id: calc1-notes-varberg-calculus-c0318-q094
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Calculus Early Transcendentals 5.7 - Sample Test Problems
paper_slug: varberg-calculus-5-7-sample-test
question_number: 13
question_label: '13'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0318-q094.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

13. $\int_{-1}^3 x^2e^{-x}\,dx$

## Hint

Integrate by parts twice, or use the tabular method with $u=x^2$ and $dv=e^{-x}dx$.

## Solution

By parts twice: $\int x^2e^{-x}dx = -x^2e^{-x}-2xe^{-x}-2e^{-x} = -e^{-x}(x^2+2x+2)$. Hence

$$\int_{-1}^3 x^2e^{-x}dx = \left[-e^{-x}(x^2+2x+2)\right]_{-1}^3 = -17e^{-3}+e = \boxed{\frac{e^4-17}{e^3}} \approx 1.8719.$$
