---
id: calc1-notes-varberg-calculus-c0431-q145
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 145
question_label: 'Problem Set 8.4 #11'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q145.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q248
- calc1-notes-varberg-calculus-c0431-q244
- calc1-notes-varberg-calculus-c0431-q239
- calc1-notes-varberg-calculus-c0431-q142
- calc1-notes-varberg-calculus-c0431-q141
- calc1-notes-varberg-calculus-c0431-q136
- calc1-notes-varberg-calculus-c0414-q52
duplicate_of: calc1-notes-varberg-calculus-c0431-q248
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_0^4 \frac{dx}{(2-3x)^{1/3}}$$

## Hint

The integrand is infinite at $x=2/3$, an interior point. Split there and evaluate each part.

## Solution

The integrand is unbounded at $x=2/3$. An antiderivative is $-\dfrac12(2-3x)^{2/3}$. Splitting at $2/3$:

$$\int_0^{2/3}=-\frac12\left[0-2^{2/3}\right]=\frac{2^{2/3}}{2},$$

$$\int_{2/3}^{4}=-\frac12\left[(-10)^{2/3}-0\right]=-\frac{10^{2/3}}{2}.$$

Both parts converge, so

$$\int_0^4\frac{dx}{(2-3x)^{1/3}}=\boxed{\frac{2^{2/3}-10^{2/3}}{2}}.$$
