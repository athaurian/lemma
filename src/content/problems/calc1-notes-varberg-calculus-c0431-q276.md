---
id: calc1-notes-varberg-calculus-c0431-q276
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 276
question_label: 'Problem Set Review & Preview #15'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q276.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 455)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q277
- calc1-notes-varberg-calculus-c0431-q275
- calc1-notes-varberg-calculus-c0431-q274
duplicate_of: calc1-notes-varberg-calculus-c0431-q277
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Evaluate the limit: $\displaystyle\lim_{x\to\infty}\frac{x^2}{e^x}$.

## Hint

$e^x$ grows faster than any power of $x$.

## Solution

The form is $\infty/\infty$. By l'Hôpital's Rule twice,

$$\lim_{x\to\infty}\frac{x^2}{e^x}=\lim_{x\to\infty}\frac{2x}{e^x}=\lim_{x\to\infty}\frac{2}{e^x}=\boxed{0}.$$
