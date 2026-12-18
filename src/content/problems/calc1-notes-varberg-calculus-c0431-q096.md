---
id: calc1-notes-varberg-calculus-c0431-q096
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 96
question_label: 'Problem Set 8.3 #5'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q096.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q140
duplicate_of: calc1-notes-varberg-calculus-c0431-q140
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_9^{\infty} \frac{x\,dx}{\sqrt{1+x^2}}$$

## Hint

For large $x$, $\dfrac{x}{\sqrt{1+x^2}}\to 1$, so the integrand does not tend to 0.

## Solution

For large $x$, $\dfrac{x}{\sqrt{1+x^2}}\to 1$. Since the integrand does not tend to 0, the integral diverges. Indeed, with $u=1+x^2$,

$$\int\frac{x\,dx}{\sqrt{1+x^2}}=\sqrt{1+x^2}\longrightarrow\infty.$$
