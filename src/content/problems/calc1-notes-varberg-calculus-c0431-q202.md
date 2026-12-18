---
id: calc1-notes-varberg-calculus-c0431-q202
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 202
question_label: 'Problem Set 8.5 Concepts Test #10'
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
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q201
- calc1-notes-varberg-calculus-c0431-q198
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: If $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=\infty$, then $\lim_{x\to a}f(x)g(x)=0$.

## Hint

The form $0\cdot\infty$ is indeterminate. Try $f(x)=x$, $g(x)=1/x^2$.

## Solution

**False.** For example $f(x)=x$ and $g(x)=1/x^2$ at $a=0$: $f\to0$, $g\to\infty$, but $f g=1/x\to\infty$. Or $f=x$, $g=1/x$ gives $fg=1$. The form $0\cdot\infty$ is indeterminate.
