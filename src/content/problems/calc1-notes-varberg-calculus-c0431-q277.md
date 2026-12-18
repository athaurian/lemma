---
id: calc1-notes-varberg-calculus-c0431-q277
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 277
question_label: 'Problem Set Review & Preview #16'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q277.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 455)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q276
- calc1-notes-varberg-calculus-c0431-q275
- calc1-notes-varberg-calculus-c0431-q274
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Evaluate the limit: $\displaystyle\lim_{n\to\infty}\frac{n^2}{e^n}$.

## Hint

$e^n$ grows faster than any power of $n$.

## Solution

The form is $\infty/\infty$. By l'Hôpital's Rule twice (treating $n$ as a continuous variable),

$$\lim_{n\to\infty}\frac{n^2}{e^n}=\lim_{n\to\infty}\frac{2n}{e^n}=\lim_{n\to\infty}\frac{2}{e^n}=\boxed{0}.$$
