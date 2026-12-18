---
id: calc1-notes-varberg-calculus-c0431-q141
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 141
question_label: 'Problem Set 8.4 #7'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q141.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q248
- calc1-notes-varberg-calculus-c0431-q244
- calc1-notes-varberg-calculus-c0431-q239
- calc1-notes-varberg-calculus-c0431-q145
- calc1-notes-varberg-calculus-c0431-q142
- calc1-notes-varberg-calculus-c0431-q136
- calc1-notes-varberg-calculus-c0414-q52
duplicate_of: calc1-notes-varberg-calculus-c0431-q248
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{-1}^{3} \frac{dx}{x^3}$$

## Hint

The integrand is infinite at $x=0$, which lies inside $[-1,3]$.

## Solution

Split at 0. On $(0,3]$,

$$\int_t^3 x^{-3}dx=\left[-\frac{1}{2x^2}\right]_t^3=-\frac{1}{18}+\frac{1}{2t^2}\longrightarrow\infty.$$

So the part over $[0,3]$ diverges, and therefore the whole integral diverges.
