---
id: calc1-notes-varberg-calculus-c0431-q006
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 6
question_label: 'Problem Set 8.1 #6'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q006.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q007
- calc1-notes-varberg-calculus-c0431-q005
duplicate_of: calc1-notes-varberg-calculus-c0431-q007
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 0} \frac{x^3 - 3x^2 + x}{x^3 - 2x}$$

## Hint

The form is $0/0$. Factor $x$ out of both numerator and denominator.

## Solution

The form is $0/0$. Factoring,

$$\frac{x^3-3x^2+x}{x^3-2x}=\frac{x(x^2-3x+1)}{x(x^2-2)}=\frac{x^2-3x+1}{x^2-2}\quad(x\neq 0),$$

so the limit is $\dfrac{1}{-2}=\boxed{-\dfrac{1}{2}}$.
