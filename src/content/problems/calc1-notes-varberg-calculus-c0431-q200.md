---
id: calc1-notes-varberg-calculus-c0431-q200
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 200
question_label: 'Problem Set 8.5 Concepts Test #8'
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
correct_choice: T
verification: self-derived
verification_script: null
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q204
duplicate_of: calc1-notes-varberg-calculus-c0431-q204
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: If $\lim_{x\to a}f(x)=0$ and $\lim_{x\to a}g(x)=\infty$, then $\lim_{x\to a}[f(x)]^{g(x)}=0$. (Assume $f(x)\ge0$ for $x\neq a$.)

## Hint

Write $f^g=e^{g\ln f}$; here $g\ln f\to(-\infty)$.

## Solution

**True.** With $f\ge0$, $f^g=e^{g\ln f}$. Since $g\to\infty$ and $\ln f\to-\infty$, the exponent $g\ln f\to-\infty$, so $f^g\to e^{-\infty}=0$. Unlike $0\cdot\infty$, the form $0^\infty$ is not indeterminate.
