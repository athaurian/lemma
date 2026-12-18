---
id: calc1-notes-varberg-calculus-c0431-q137
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 137
question_label: 'Problem Set 8.4 #3'
points: null
language: en
topics:
- definite-integrals
- integration-techniques
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q137.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q245
- calc1-notes-varberg-calculus-c0431-q148
- calc1-notes-varberg-calculus-c0431-q139
- calc1-notes-varberg-calculus-c0431-q138
duplicate_of: calc1-notes-varberg-calculus-c0431-q245
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_3^{10} \frac{dx}{\sqrt{2x-3}}$$

## Hint

There is no singularity on $[3,10]$; an antiderivative is $\sqrt{2x-3}$.

## Solution

The integrand is continuous on $[3,10]$ (the zero of $2x-3$ is at $x=3/2$, outside). Hence

$$\int_3^{10}\frac{dx}{\sqrt{2x-3}}=\left[\sqrt{2x-3}\right]_3^{10}=\boxed{\sqrt{17}-\sqrt3}.$$
