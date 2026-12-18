---
id: calc1-notes-varberg-calculus-c0431-q140
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 140
question_label: 'Problem Set 8.4 #6'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q140.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q096
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_{100}^{\infty} \frac{x\,dx}{\sqrt{1+x^2}}$$

## Hint

For large $x$ the integrand behaves like 1, so the area is infinite.

## Solution

With $u=1+x^2$, $\int\dfrac{x\,dx}{\sqrt{1+x^2}}=\sqrt{1+x^2}$, so

$$\int_{100}^{\infty}\frac{x\,dx}{\sqrt{1+x^2}}=\lim_{b\to\infty}\left(\sqrt{1+b^2}-\sqrt{10001}\right)=\boxed{\infty}.$$

The integral diverges.
