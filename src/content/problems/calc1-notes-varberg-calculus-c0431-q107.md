---
id: calc1-notes-varberg-calculus-c0431-q107
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 107
question_label: 'Problem Set 8.3 #16'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q107.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q097
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_4^{\infty} \frac{dx}{(\pi - x)^{2/3}}$$

## Hint

For $x>4$, $(\pi-x)^{2/3}=(x-\pi)^{2/3}$, and $\int x^{-2/3}dx$ diverges.

## Solution

For $x>\pi$, $(\pi-x)^{2/3}=((x-\pi)^2)^{1/3}=(x-\pi)^{2/3}$. Then

$$\int_4^{\infty}(x-\pi)^{-2/3}dx=\left[3(x-\pi)^{1/3}\right]_4^{\infty}=\boxed{\infty}.$$

The integral diverges (the exponent $2/3<1$).
