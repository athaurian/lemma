---
id: calc1-notes-varberg-calculus-c0431-q261
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 261
question_label: 'Problem Set 8.5 Sample Test #44'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q261.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q260
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Use a comparison test to decide whether the integral converges or diverges.

$$\int_1^{\infty}\frac{\ln x}{x^3}\,dx$$

## Hint

For $x\ge1$, $\ln x\le x$, so $\dfrac{\ln x}{x^3}\le\dfrac{1}{x^2}$.

## Solution

For $x\ge1$, $\ln x\le x$, so

$$0\le\frac{\ln x}{x^3}\le\frac{1}{x^2}.$$

Since $\int_1^{\infty}x^{-2}dx$ converges, the given integral converges (indeed it equals $1/4$).
