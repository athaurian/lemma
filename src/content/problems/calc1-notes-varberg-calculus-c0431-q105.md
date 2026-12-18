---
id: calc1-notes-varberg-calculus-c0431-q105
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 105
question_label: 'Problem Set 8.3 #14'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q105.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q249
- calc1-notes-varberg-calculus-c0431-q094
duplicate_of: calc1-notes-varberg-calculus-c0431-q249
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_1^{\infty} xe^{-x}\,dx$$

## Hint

Integrate by parts with $u=x$, $dv=e^{-x}dx$.

## Solution

Integration by parts: $\int xe^{-x}dx=-(x+1)e^{-x}$. Hence

$$\int_1^{\infty}xe^{-x}dx=\left[-(x+1)e^{-x}\right]_1^{\infty}=0+\frac{2}{e}=\boxed{\frac{2}{e}}.$$

The integral converges to $\dfrac{2}{e}$.
