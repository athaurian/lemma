---
id: calc1-notes-varberg-calculus-c0431-q248
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 248
question_label: 'Problem Set 8.5 Sample Test #31'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q248.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q244
- calc1-notes-varberg-calculus-c0431-q239
- calc1-notes-varberg-calculus-c0431-q145
- calc1-notes-varberg-calculus-c0431-q142
- calc1-notes-varberg-calculus-c0431-q141
- calc1-notes-varberg-calculus-c0431-q136
- calc1-notes-varberg-calculus-c0414-q52
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_3^5\frac{dx}{(4-x)^{2/3}}$$

## Hint

The integrand is infinite at $x=4$; split there and use $u=4-x$.

## Solution

With $u=4-x$, an antiderivative is $-3(4-x)^{1/3}$. Split at 4:

$$\int_3^4=-3\left[0-1\right]=3,\qquad \int_4^5=-3\left[(-1)^{1/3}-0\right]=3.$$

Hence

$$\int_3^5\frac{dx}{(4-x)^{2/3}}=\boxed{6}.$$
