---
id: calc1-notes-varberg-calculus-c0431-q241
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 241
question_label: 'Problem Set 8.5 Sample Test #24'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q241.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q164
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{1/2}^{2}\frac{dx}{x(\ln x)^{1/5}}$$

## Hint

The integrand is infinite at $x=1$; substitute $u=\ln x$.

## Solution

With $u=\ln x$, $du=dx/x$; $x=1/2\Rightarrow u=-\ln2$, $x=2\Rightarrow u=\ln2$:

$$\int_{-\ln2}^{\ln2}u^{-1/5}du=\left[\frac54u^{4/5}\right]_{-\ln2}^{\ln2}=\frac54\left((\ln2)^{4/5}-(-\ln2)^{4/5}\right)=\boxed{0}.$$

The integral converges to $0$ (the integrand is odd in $u$).
