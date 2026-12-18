---
id: calc1-notes-varberg-calculus-c0431-q100
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 100
question_label: 'Problem Set 8.3 #9'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q100.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q243
- calc1-notes-varberg-calculus-c0431-q240
- calc1-notes-varberg-calculus-c0431-q237
- calc1-notes-varberg-calculus-c0431-q149
- calc1-notes-varberg-calculus-c0431-q106
- calc1-notes-varberg-calculus-c0431-q098
- calc1-notes-varberg-calculus-c0431-q093
duplicate_of: calc1-notes-varberg-calculus-c0431-q243
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_1^{\infty} \frac{dx}{x^{0.99999}}$$

## Hint

This is $\int_1^\infty x^{-p}\,dx$ with $p=0.99999<1$, which diverges.

## Solution

$$\int_1^{\infty}x^{-0.99999}dx=\left[\frac{x^{0.00001}}{0.00001}\right]_1^{\infty}=\boxed{\infty}.$$

The integral diverges because the exponent satisfies $p=0.99999<1$.
