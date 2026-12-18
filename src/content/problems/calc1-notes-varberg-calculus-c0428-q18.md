---
id: calc1-notes-varberg-calculus-c0428-q18
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 8
question_label: Review & Preview Problem 8
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q18.py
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
- calc1-notes-varberg-calculus-c0428-q17
---

## Problem

Evaluate the limit.
$$\lim_{x\to\infty}\frac{2x+1}{x+5}$$

## Hint

Divide numerator and denominator by $x$.

## Solution

Dividing by $x$,
$$\frac{2x+1}{x+5} = \frac{2+1/x}{1+5/x} \longrightarrow 2$$
as $x\to\infty$. Hence the limit is $\boxed{2}$.
