---
id: calc1-notes-varberg-calculus-c0431-q243
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 243
question_label: 'Problem Set 8.5 Sample Test #26'
points: null
language: en
topics:
- definite-integrals
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q243.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q240
- calc1-notes-varberg-calculus-c0431-q237
- calc1-notes-varberg-calculus-c0431-q149
- calc1-notes-varberg-calculus-c0431-q106
- calc1-notes-varberg-calculus-c0431-q100
- calc1-notes-varberg-calculus-c0431-q098
- calc1-notes-varberg-calculus-c0431-q093
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{-\infty}^{0}\frac{dx}{(2-x)^2}$$

## Hint

Substitute $u=2-x$.

## Solution

With $u=2-x$, $du=-dx$; $x=-\infty\Rightarrow u=\infty$, $x=0\Rightarrow u=2$:

$$\int_{-\infty}^{0}\frac{dx}{(2-x)^2}=\int_2^{\infty}\frac{du}{u^2}=\left[-\frac1u\right]_2^{\infty}=\boxed{\frac12}.$$
