---
id: calc1-notes-varberg-calculus-c0431-q150
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 150
question_label: 'Problem Set 8.4 #16'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q150.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q147
- calc1-notes-varberg-calculus-c0431-q146
- calc1-notes-varberg-calculus-c0431-q144
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_0^3 \frac{x\,dx}{(x^2-9)^{2/3}}$$

## Hint

The integrand is infinite at $x=3$ (the other singularity is at $-3$, outside). Substitute $u=x^2-9$.

## Solution

With $u=x^2-9$, $du=2x\,dx$, and the singularity at $x=3$ is integrable ($2/3<1$):

$$\int_0^3x(x^2-9)^{-2/3}dx=\frac12\int_{-9}^{0}u^{-2/3}du=\frac12\left[3u^{1/3}\right]_{-9}^{0}=\boxed{\frac32\sqrt[3]{9}}.$$

The integral converges to $\dfrac32\sqrt[3]{9}$.
