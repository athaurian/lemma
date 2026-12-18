---
id: calc1-notes-varberg-calculus-c0431-q064
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 64
question_label: 'Problem Set 8.2 #22'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q064.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 439)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q065
duplicate_of: calc1-notes-varberg-calculus-c0431-q065
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to \infty} x^x$$

## Hint

Both base and exponent tend to $\infty$. Is this an indeterminate form?

## Solution

As $x\to\infty$, both $x$ and the exponent $x$ tend to $\infty$. This is an $\infty^\infty$ form, which is not indeterminate: both forces work in the same direction. Hence

$$\lim_{x\to\infty}x^x=\boxed{\infty}.$$
