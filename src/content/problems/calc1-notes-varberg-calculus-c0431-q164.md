---
id: calc1-notes-varberg-calculus-c0431-q164
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 164
question_label: 'Problem Set 8.4 #30'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q164.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q241
duplicate_of: calc1-notes-varberg-calculus-c0431-q241
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_1^{10} \frac{dx}{x\ln^{100}x}$$

## Hint

The integrand is infinite at $x=1$; substitute $u=\ln x$.

## Solution

With $u=\ln x$:

$$\int_1^{10}\frac{dx}{x\ln^{100}x}=\int_0^{\ln10}u^{-100}du=\left[\frac{u^{-99}}{-99}\right]_0^{\ln 10}=\boxed{\infty}.$$

The integral diverges.
