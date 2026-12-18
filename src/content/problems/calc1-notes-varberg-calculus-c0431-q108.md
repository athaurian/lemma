---
id: calc1-notes-varberg-calculus-c0431-q108
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 108
question_label: 'Problem Set 8.3 #17'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q108.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q251
- calc1-notes-varberg-calculus-c0431-q250
duplicate_of: calc1-notes-varberg-calculus-c0431-q251
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{-\infty}^{\infty} \frac{x\,dx}{2x^2+9}$$

## Hint

An antiderivative is $\frac14\ln(2x^2+9)$; each half diverges, even though the function is odd.

## Solution

$$\int_0^{\infty}\frac{x\,dx}{2x^2+9}=\left[\frac14\ln(2x^2+9)\right]_0^{\infty}=\boxed{\infty},$$

and similarly the integral over $(-\infty,0]$ diverges. By definition, $\int_{-\infty}^{\infty}=\int_{-\infty}^0+\int_0^{\infty}$, so the given improper integral diverges. (Its Cauchy principal value would be 0 by symmetry, but that is not the improper integral.)
