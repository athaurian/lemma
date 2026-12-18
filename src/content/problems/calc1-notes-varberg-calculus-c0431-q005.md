---
id: calc1-notes-varberg-calculus-c0431-q005
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 5
question_label: 'Problem Set 8.1 #5'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q005.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q007
- calc1-notes-varberg-calculus-c0431-q006
duplicate_of: calc1-notes-varberg-calculus-c0431-q007
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to -2} \frac{x^2 + 6x + 8}{x^2 - 3x - 10}$$

## Hint

The form is $0/0$ since both quadratics vanish at $x=-2$. Factor and cancel, or apply l'Hôpital's Rule.

## Solution

The form is $0/0$. Factoring,

$$\frac{x^2+6x+8}{x^2-3x-10}=\frac{(x+2)(x+4)}{(x+2)(x-5)}=\frac{x+4}{x-5}\quad(x\neq -2),$$

so the limit is $\dfrac{-2+4}{-2-5}=\boxed{-\dfrac{2}{7}}$.
