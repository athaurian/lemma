---
id: calc1-notes-varberg-calculus-c0428-q17
course: calc1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Varberg, Calculus Early Transcendentals - Review & Preview Problems
paper_slug: calc1-notes-varberg-calculus-c0428
question_number: 7
question_label: Review & Preview Problem 7
points: null
language: en
topics:
- limits-and-continuity
difficulty: 1
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc1-notes-varberg-calculus-c0428-q17.py
source_files:
- /home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
- The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424.
- The book prints no answer key for the review problems, so the limit was checked with SymPy.
duplicate_of: calc1-notes-varberg-calculus-c0428-q18
also_appeared_in:
- calc1-notes-varberg-calculus-c0428-q18
---

## Problem

Evaluate the limit.
$$\lim_{x\to\infty}\frac{x^2+1}{x^2-1}$$

## Hint

Divide numerator and denominator by the highest power, $x^2$.

## Solution

Dividing by $x^2$,
$$\frac{x^2+1}{x^2-1} = \frac{1+1/x^2}{1-1/x^2} \longrightarrow \frac{1+0}{1-0} = 1$$
as $x\to\infty$. Hence the limit is $\boxed{1}$.
