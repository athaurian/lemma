---
id: calc1-notes-varberg-calculus-c0431-q147
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 147
question_label: 'Problem Set 8.4 #13'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 3
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q147.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q150
- calc1-notes-varberg-calculus-c0431-q146
- calc1-notes-varberg-calculus-c0431-q144
duplicate_of: calc1-notes-varberg-calculus-c0431-q150
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_0^{-4} \frac{x\,dx}{16-2x^2}$$

## Hint

The integrand is infinite at $x=-2\sqrt2$, inside $[-4,0]$. Split there; the logarithm will show divergence.

## Solution

An antiderivative is $-\dfrac14\ln|16-2x^2|$. The integrand is infinite at $x=-2\sqrt2$, so split:

$$\int_0^{-2\sqrt2}=-\frac14\left[\ln|16-2x^2|\right]_0^{-2\sqrt2}=-\frac14(-\infty-\ln 16)=\boxed{\infty}.$$

Hence the integral diverges. (The naive evaluation across the singularity would give 0, which is only the Cauchy principal value, not the improper integral.)
