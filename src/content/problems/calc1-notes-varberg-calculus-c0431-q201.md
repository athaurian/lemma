---
id: calc1-notes-varberg-calculus-c0431-q201
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 201
question_label: 'Problem Set 8.5 Concepts Test #9'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 2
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
- calc1-notes-varberg-calculus-c0431-q202
- calc1-notes-varberg-calculus-c0431-q198
duplicate_of: calc1-notes-varberg-calculus-c0431-q202
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: If $\lim_{x\to a}f(x)=-1$ and $\lim_{x\to a}g(x)=\infty$, then $\lim_{x\to a}[f(x)]^{g(x)}=-\infty$.

## Hint

A negative base raised to varying powers oscillates in sign and is not even real for most exponents.

## Solution

**False.** With base tending to $-1$ and exponent to $\infty$, the powers oscillate between positive and negative values (and are undefined for most real exponents when the base is negative). For example $(-1)^{g}$ has no limit as $g\to\infty$. The expression is not $-\infty$.
