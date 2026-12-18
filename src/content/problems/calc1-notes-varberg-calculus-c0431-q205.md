---
id: calc1-notes-varberg-calculus-c0431-q205
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 205
question_label: 'Problem Set 8.5 Concepts Test #13'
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
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q203
- calc1-notes-varberg-calculus-c0431-q199
- calc1-notes-varberg-calculus-c0431-q197
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false: If $\lim_{x\to\infty}\ln f(x)=2$, then $\lim_{x\to\infty}f(x)=e^2$.

## Hint

The exponential function is continuous.

## Solution

**True.** $f(x)=e^{\ln f(x)}$ and $u\mapsto e^u$ is continuous, so $\lim f=e^{\lim\ln f}=e^2$.
