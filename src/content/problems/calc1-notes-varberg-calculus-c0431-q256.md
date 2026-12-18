---
id: calc1-notes-varberg-calculus-c0431-q256
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 256
question_label: 'Problem Set 8.5 Sample Test #39'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
correct_choice: null
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q257
duplicate_of: calc1-notes-varberg-calculus-c0431-q257
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

For what values of $p$ does the integral $\displaystyle\int_1^{\infty}\frac{dx}{x^p}$ converge and for what values does it diverge?

## Hint

Compute $\int_1^b x^{-p}dx$ for $p\neq1$ and $p=1$.

## Solution

For $p\neq1$, $\int_1^{b}x^{-p}dx=\dfrac{b^{1-p}-1}{1-p}$. As $b\to\infty$ this converges iff $1-p<0$, i.e. $p>1$ (value $\frac{1}{p-1}$), and diverges for $p<1$. For $p=1$, $\int_1^b dx/x=\ln b\to\infty$ diverges.

Hence the integral converges for $\boxed{p>1}$ and diverges for $p\le1$.
