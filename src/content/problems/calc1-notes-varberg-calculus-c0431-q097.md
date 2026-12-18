---
id: calc1-notes-varberg-calculus-c0431-q097
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 97
question_label: 'Problem Set 8.3 #6'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q097.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q107
duplicate_of: calc1-notes-varberg-calculus-c0431-q107
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_1^{\infty} \frac{dx}{2\pi x}$$

## Hint

$\int \frac{dx}{x}=\ln x$, which grows without bound.

## Solution

$$\int_1^{\infty}\frac{dx}{2\pi x}=\frac{1}{2\pi}\lim_{b\to\infty}\ln b=\boxed{\infty}.$$

The integral diverges.
