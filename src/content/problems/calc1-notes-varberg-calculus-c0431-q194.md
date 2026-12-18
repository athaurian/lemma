---
id: calc1-notes-varberg-calculus-c0431-q194
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 194
question_label: 'Problem Set 8.5 Concepts Test #2'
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
- calc1-notes-varberg-calculus-c0431-q193
duplicate_of: calc1-notes-varberg-calculus-c0431-q196
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: $\displaystyle\lim_{x\to\infty}\frac{x^{1/10}}{\ln x}=\infty$.

## Hint

Any positive power of $x$ dominates $\ln x$.

## Solution

**True.** For any $a>0$, $\dfrac{x^a}{\ln x}\to\infty$: one application of l'Hôpital's Rule gives $\dfrac{(1/10)x^{-9/10}}{1/x}=\dfrac{x^{1/10}}{10}\to\infty$.
