---
id: calc1-notes-varberg-calculus-c0431-q193
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 193
question_label: 'Problem Set 8.5 Concepts Test #1'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: true-false
choices:
- key: T
  text: 'True'
- key: F
  text: 'False'
correct_choice: T
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q196
- calc1-notes-varberg-calculus-c0431-q195
- calc1-notes-varberg-calculus-c0431-q194
duplicate_of: calc1-notes-varberg-calculus-c0431-q196
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: $\displaystyle\lim_{x\to\infty}\frac{x^{100}}{e^x}=0$.

## Hint

Exponentials grow faster than any power of $x$.

## Solution

**True.** $e^x$ grows faster than any power of $x$, so $x^{100}/e^x\to0$ (apply l'Hôpital's Rule 100 times).
