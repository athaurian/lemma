---
id: calc1-notes-varberg-calculus-c0378-q076
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.2'
paper_slug: calc1-notes-varberg-calculus-c0378-7-2
question_number: 18
question_label: '18'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 3
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q076.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in: []
---

## Problem

$\int_1^5 \sqrt{2x}\ln(x^3)\,dx$

## Hint

Write $\ln(x^3) = 3\ln x$, then parts with $u = \ln x$, $dv = \sqrt{2x}\,dx$.

## Solution

Since $\ln(x^3) = 3\ln x$ and $\int\sqrt{x}\ln x\,dx = \frac{2}{3}x^{3/2}\ln x - \frac{4}{9}x^{3/2}$, we get $\int\sqrt{2x}\ln(x^3)dx = 3\sqrt{2}\left(\frac{2}{3}x^{3/2}\ln x - \frac{4}{9}x^{3/2}\right) + C = \sqrt{2}\,x^{3/2}\left(2\ln x - \frac{4}{3}\right) + C$. Hence the value is $\boxed{\sqrt{2}\left(2\sqrt{125}\ln 5 - \frac{4}{3}\sqrt{125} + \frac{4}{3}\right)}$.
