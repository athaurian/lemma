---
id: calc1-notes-varberg-calculus-c0431-q250
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 250
question_label: 'Problem Set 8.5 Sample Test #33'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q250.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q251
- calc1-notes-varberg-calculus-c0431-q108
duplicate_of: calc1-notes-varberg-calculus-c0431-q251
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{-\infty}^{\infty}\frac{x\,dx}{x^2+1}$$

## Hint

Split at 0: each half behaves like $\int dx/x$.

## Solution

$$\int_0^{\infty}\frac{x\,dx}{x^2+1}=\left[\frac12\ln(x^2+1)\right]_0^{\infty}=\boxed{\infty}.$$

Since one half diverges, the whole integral diverges (the symmetric cancellation is only the principal value).
