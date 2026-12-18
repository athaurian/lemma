---
id: calc1-notes-varberg-calculus-c0431-q149
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 149
question_label: 'Problem Set 8.4 #15'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q149.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q243
- calc1-notes-varberg-calculus-c0431-q240
- calc1-notes-varberg-calculus-c0431-q237
- calc1-notes-varberg-calculus-c0431-q106
- calc1-notes-varberg-calculus-c0431-q100
- calc1-notes-varberg-calculus-c0431-q098
- calc1-notes-varberg-calculus-c0431-q093
duplicate_of: calc1-notes-varberg-calculus-c0431-q243
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{-\infty}^{1} \frac{dx}{(x+1)^{4/3}}$$

## Hint

The integrand is infinite at $x=-1$, which lies in $(-\infty,1]$, with exponent $4/3>1$.

## Solution

Split at $x=-1$. For $t>-1$,

$$\int_{-1}^{t}(x+1)^{-4/3}dx=\left[-3(x+1)^{-1/3}\right]_{-1}^{t}\longrightarrow +\infty.$$

So the integral diverges.
