---
id: "calc1-notes-varberg-calculus-c0431-q134"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 134
question_label: "Problem Set 8.3 #43"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integral-applications"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q134.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 449)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Approximate $\displaystyle\frac{1}{\sqrt{2\pi}}\int_{-a}^{a}\exp(-x^2/2)\,dx$ for $a=1$, $2$, $3$, and $4$.

## Hint

This is the standard normal probability $P(-a\le Z\le a)$; evaluate numerically.

## Solution

Numerically:

- $a=1$: $\boxed{0.6827}$
- $a=2$: $\boxed{0.9545}$
- $a=3$: $\boxed{0.9973}$
- $a=4$: $\boxed{0.99994}$

The values increase toward 1, the total area under the standard normal density.
