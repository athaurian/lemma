---
id: calc1-notes-varberg-calculus-c0428-q13
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 3
question_label: Review & Preview Problem 3
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q13.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424.
- The book prints no answer key for the review problems, so the limit was checked with SymPy.
duplicate_of: null
also_appeared_in:
- calc1-notes-varberg-calculus-c0428-q12
- calc1-notes-varberg-calculus-c0428-q11
---

## Problem

Evaluate the limit.
$$\lim_{x\to 3}\frac{x^2-9}{x-3}$$

## Hint

Both numerator and denominator vanish at $x=3$. Factor the numerator.

## Solution

For $x \ne 3$,
$$\frac{x^2-9}{x-3} = \frac{(x-3)(x+3)}{x-3} = x+3,$$
so
$$\lim_{x\to 3}\frac{x^2-9}{x-3} = \lim_{x\to 3}(x+3) = \boxed{6}.$$
