---
id: calc1-notes-varberg-calculus-c0431-q007
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)
paper_slug: varberg-calculus-ch08
question_number: 7
question_label: 'Problem Set 8.1 #7'
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
correct_choice: null
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0431-q007.py
rubric_typo_suspected: false
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 434)
rubric_files: []
references: []
also_appeared_in:
- calc1-notes-varberg-calculus-c0431-q006
- calc1-notes-varberg-calculus-c0431-q005
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\lim_{x \to 1^-} \frac{x^2 - 2x + 2}{x^2 - 1}$$

## Hint

Check the form first. The numerator tends to 1 while the denominator tends to $0$ through negative values.

## Solution

As $x\to 1^-$, $x^2-2x+2\to 1$ and $x^2-1\to 0^-$. Hence the quotient tends to $-\infty$:

$$\lim_{x\to 1^-}\frac{x^2-2x+2}{x^2-1}=\boxed{-\infty}.$$

This is not an indeterminate form, so l'Hôpital's Rule does not apply.
