---
id: calc1-notes-varberg-calculus-c0431-q283
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 283
question_label: 'Problem Set Review & Preview #22'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q283.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 455)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q282
- calc1-notes-varberg-calculus-c0431-q281
- calc1-notes-varberg-calculus-c0431-q280
- calc1-notes-varberg-calculus-c0431-q279
- calc1-notes-varberg-calculus-c0431-q278
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Which of the improper integrals converge? $\displaystyle\int_2^{\infty}\frac{dx}{x(\ln x)^2}$

## Hint

Substitute $u=\ln x$.

## Solution

With $u=\ln x$:

$$\int_2^{\infty}\frac{dx}{x(\ln x)^2}=\int_{\ln2}^{\infty}\frac{du}{u^2}=\boxed{\frac{1}{\ln 2}}.$$

The integral **converges** to $\dfrac{1}{\ln2}$.
