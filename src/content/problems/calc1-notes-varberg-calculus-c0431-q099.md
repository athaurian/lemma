---
id: calc1-notes-varberg-calculus-c0431-q099
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 99
question_label: 'Problem Set 8.3 #8'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q099.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q101
duplicate_of: calc1-notes-varberg-calculus-c0431-q101
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{10}^{\infty} \frac{x\,dx}{1+x^2}$$

## Hint

Substitute $u=1+x^2$: the antiderivative is $\frac12\ln(1+x^2)$.

## Solution

$$\int_{10}^{\infty}\frac{x\,dx}{1+x^2}=\left[\frac12\ln(1+x^2)\right]_{10}^{\infty}=\infty.$$

The integral diverges.
