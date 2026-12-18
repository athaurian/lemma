---
id: calc1-notes-varberg-calculus-c0431-q282
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 282
question_label: 'Problem Set Review & Preview #21'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q282.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 455)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q283
- calc1-notes-varberg-calculus-c0431-q281
- calc1-notes-varberg-calculus-c0431-q280
- calc1-notes-varberg-calculus-c0431-q279
- calc1-notes-varberg-calculus-c0431-q278
duplicate_of: calc1-notes-varberg-calculus-c0431-q283
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Which of the improper integrals converge? $\displaystyle\int_2^{\infty}\frac{dx}{x\ln x}$

## Hint

Substitute $u=\ln x$.

## Solution

With $u=\ln x$:

$$\int_2^{\infty}\frac{dx}{x\ln x}=\int_{\ln2}^{\infty}\frac{du}{u}=\boxed{\infty}.$$

The integral **diverges**.
