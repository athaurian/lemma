---
id: calc1-notes-varberg-calculus-c0431-q094
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 94
question_label: 'Problem Set 8.3 #3'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q094.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q249
- calc1-notes-varberg-calculus-c0431-q105
duplicate_of: calc1-notes-varberg-calculus-c0431-q249
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_1^{\infty} 2xe^{-x^2}\,dx$$

## Hint

Substitute $u=x^2$, $du=2x\,dx$.

## Solution

With $u=x^2$, $du=2x\,dx$:

$$\int_1^{\infty}2xe^{-x^2}dx=\int_1^{\infty}e^{-u}du=\left[-e^{-u}\right]_1^{\infty}=e^{-1}.$$

The integral converges to $\boxed{\dfrac{1}{e}}$.
