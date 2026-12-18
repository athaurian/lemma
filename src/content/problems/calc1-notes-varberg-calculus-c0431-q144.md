---
id: calc1-notes-varberg-calculus-c0431-q144
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 144
question_label: 'Problem Set 8.4 #10'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q144.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q150
- calc1-notes-varberg-calculus-c0431-q147
- calc1-notes-varberg-calculus-c0431-q146
duplicate_of: calc1-notes-varberg-calculus-c0431-q150
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_0^1 \frac{x\,dx}{(1-x^2)^{2/3}}$$

## Hint

Substitute $u=1-x^2$, $du=-2x\,dx$.

## Solution

With $u=1-x^2$:

$$\int_0^1x(1-x^2)^{-2/3}dx=\frac12\int_0^1u^{-2/3}du=\frac12\left[3u^{1/3}\right]_0^1=\frac32.$$

The integral converges to $\boxed{\dfrac32}$.
