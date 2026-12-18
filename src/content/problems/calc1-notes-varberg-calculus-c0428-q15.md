---
id: "calc1-notes-varberg-calculus-c0428-q15"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 5
question_label: "Review & Preview Problem 5"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q15.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 429)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book prints the instruction once for the whole set; it is repeated in the statement so the problem stands alone. PDF page 429 is printed page 424."
  - "The book prints no answer key for the review problems, so the limit was checked with SymPy."
---

## Problem

Evaluate the limit.
$$\lim_{x\to 0}\frac{\sin 2x}{x}$$

## Hint

Use $\lim_{u\to 0}\frac{\sin u}{u} = 1$ after adjusting the denominator to match the argument.

## Solution

Write
$$\frac{\sin 2x}{x} = 2\cdot\frac{\sin 2x}{2x}.$$
With $u = 2x \to 0$,
$$\lim_{x\to 0}\frac{\sin 2x}{x} = 2\lim_{u\to 0}\frac{\sin u}{u} = \boxed{2}.$$
