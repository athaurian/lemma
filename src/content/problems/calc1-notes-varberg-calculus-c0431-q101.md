---
id: calc1-notes-varberg-calculus-c0431-q101
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 101
question_label: 'Problem Set 8.3 #10'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q101.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q099
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_1^{\infty} \frac{x\,dx}{(1+x^2)^2}$$

## Hint

Substitute $u=1+x^2$, $du=2x\,dx$.

## Solution

With $u=1+x^2$:

$$\int_1^{\infty}\frac{x\,dx}{(1+x^2)^2}=\frac12\int_2^{\infty}u^{-2}du=\frac12\left[-\frac1u\right]_2^{\infty}=\boxed{\frac14}.$$

The integral converges to $\dfrac14$.
