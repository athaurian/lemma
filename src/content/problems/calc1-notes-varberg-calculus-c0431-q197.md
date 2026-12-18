---
id: calc1-notes-varberg-calculus-c0431-q197
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 197
question_label: 'Problem Set 8.5 Concepts Test #5'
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
correct_choice: F
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 453)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q205
- calc1-notes-varberg-calculus-c0431-q203
- calc1-notes-varberg-calculus-c0431-q199
duplicate_of: calc1-notes-varberg-calculus-c0431-q205
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: If $\lim_{x\to a}f(x)=\lim_{x\to a}g(x)=\infty$, then $\lim_{x\to a}\dfrac{f(x)}{g(x)}=1$.

## Hint

Try $f(x)=1/x^2$ and $g(x)=1/x^4$ at $a=0$.

## Solution

**False.** For example, with $a=0$, $f(x)=1/x^2$ and $g(x)=1/x^4$, both tend to $\infty$ but $f/g=x^2\to0$, not 1. The form $\infty/\infty$ is indeterminate.
