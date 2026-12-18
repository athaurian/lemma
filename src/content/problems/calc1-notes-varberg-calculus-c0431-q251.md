---
id: calc1-notes-varberg-calculus-c0431-q251
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 251
question_label: 'Problem Set 8.5 Sample Test #34'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q251.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q250
- calc1-notes-varberg-calculus-c0431-q108
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{-\infty}^{\infty}\frac{x\,dx}{1+x^4}$$

## Hint

The integrand is odd; check absolute convergence with $|x|/(1+x^4)\le 1/x^3$ for large $x$.

## Solution

The integrand is odd and integrable in absolute value: for large $x$, $\left|\dfrac{x}{1+x^4}\right|\le\dfrac{1}{x^3}$, whose integral converges. Hence the integral converges, and by oddness

$$\int_{-\infty}^{\infty}\frac{x\,dx}{1+x^4}=\boxed{0}.$$
