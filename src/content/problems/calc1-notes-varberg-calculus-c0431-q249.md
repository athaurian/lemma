---
id: calc1-notes-varberg-calculus-c0431-q249
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 249
question_label: 'Problem Set 8.5 Sample Test #32'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q249.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q105
- calc1-notes-varberg-calculus-c0431-q094
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_2^{\infty}xe^{-x^2}\,dx$$

## Hint

Substitute $u=x^2$.

## Solution

With $u=x^2$, $du=2x\,dx$:

$$\int_2^{\infty}xe^{-x^2}dx=\frac12\int_4^{\infty}e^{-u}du=\boxed{\frac{e^{-4}}{2}}.$$
