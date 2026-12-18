---
id: calc1-notes-varberg-calculus-c0431-q239
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 239
question_label: 'Problem Set 8.5 Sample Test #22'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q239.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q248
- calc1-notes-varberg-calculus-c0431-q244
- calc1-notes-varberg-calculus-c0431-q145
- calc1-notes-varberg-calculus-c0431-q142
- calc1-notes-varberg-calculus-c0431-q141
- calc1-notes-varberg-calculus-c0431-q136
- calc1-notes-varberg-calculus-c0414-q52
duplicate_of: calc1-notes-varberg-calculus-c0431-q248
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{-1}^{1}\frac{dx}{1-x}$$

## Hint

The integrand is infinite at $x=1$; split there.

## Solution

The integrand is unbounded at $x=1$. For $t<1$,

$$\int_{-1}^{t}\frac{dx}{1-x}=\left[-\ln(1-x)\right]_{-1}^{t}=-\ln(1-t)+\ln2\longrightarrow\boxed{\infty}.$$

The integral diverges.
