---
id: calc1-notes-varberg-calculus-c0378-q165
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Calculus Early Transcendentals (Varberg): Problem Set 7.3'
paper_slug: calc1-notes-varberg-calculus-c0378-7-3
question_number: 30
question_label: '30'
points: null
language: en
topics:
- integration-techniques
- definite-integrals
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0378-q165.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 395)
rubric_files: []
has_diagram: false
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0378-q164
---

## Problem

Find $\int_{-L}^{L} \cos\frac{m\pi x}{L}\cos\frac{n\pi x}{L}\,dx$, $m \ne n$, $m,n$ integers.

## Hint

Use the product-to-sum identity and integrate over a whole number of periods.

## Solution

$\cos\frac{m\pi x}{L}\cos\frac{n\pi x}{L} = \frac{1}{2}\left[\cos\frac{(m+n)\pi x}{L} + \cos\frac{(m-n)\pi x}{L}\right]$. Each cosine integrates to zero over $[-L,L]$ because $m\pm n$ is a nonzero integer, so the value is $\boxed{0}$.
