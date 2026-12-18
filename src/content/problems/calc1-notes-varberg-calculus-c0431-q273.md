---
id: calc1-notes-varberg-calculus-c0431-q273
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 273
question_label: 'Problem Set Review & Preview #12'
points: null
language: en
topics:
- definite-integrals
difficulty: 2
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q273.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 455)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q272
- calc1-notes-varberg-calculus-c0431-q271
- calc1-notes-varberg-calculus-c0431-q270
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Evaluate the sum: $\displaystyle\sum_{k=1}^{4}\frac{1-\frac{1}{2^k}}{2^k}$.

## Hint

Write the summand as $2^{-k}-4^{-k}$.

## Solution

$$\frac{1-2^{-k}}{2^k}=2^{-k}-4^{-k},$$

so

$$\sum_{k=1}^4\left(2^{-k}-4^{-k}\right)=\left(\frac12+\frac14+\frac18+\frac1{16}\right)-\left(\frac14+\frac1{16}+\frac1{64}+\frac1{256}\right)=\frac{15}{16}-\frac{85}{256}=\boxed{\frac{155}{256}}.$$
