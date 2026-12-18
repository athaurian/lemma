---
id: calc1-notes-varberg-calculus-c0431-q138
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 138
question_label: 'Problem Set 8.4 #4'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q138.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q245
- calc1-notes-varberg-calculus-c0431-q148
- calc1-notes-varberg-calculus-c0431-q139
- calc1-notes-varberg-calculus-c0431-q137
duplicate_of: calc1-notes-varberg-calculus-c0431-q245
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_0^9 \frac{dx}{\sqrt{9-x}}$$

## Hint

The integrand is infinite at $x=9$; substitute $u=9-x$.

## Solution

With $u=9-x$, $du=-dx$:

$$\int_0^9(9-x)^{-1/2}dx=\int_0^9 u^{-1/2}du=2\sqrt{u}\Big|_0^9=\boxed{6}.$$

The integral converges to 6.
