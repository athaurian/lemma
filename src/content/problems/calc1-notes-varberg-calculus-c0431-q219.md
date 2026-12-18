---
id: calc1-notes-varberg-calculus-c0431-q219
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 219
question_label: 'Problem Set 8.5 Sample Test #2'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q219.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q004
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x\to0}\frac{\tan 2x}{\sin 3x}$$

## Hint

Use $\tan 2x\sim 2x$ and $\sin 3x\sim 3x$.

## Solution

$$\lim_{x\to0}\frac{\tan 2x}{\sin 3x}=\lim_{x\to0}\frac{\frac{\tan 2x}{2x}\cdot 2x}{\frac{\sin 3x}{3x}\cdot 3x}=\boxed{\frac{2}{3}}.$$
