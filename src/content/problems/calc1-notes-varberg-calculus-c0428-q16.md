---
id: "calc1-notes-varberg-calculus-c0428-q16"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Review & Preview Problems"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 6
question_label: "Review & Preview Problem 6"
points: null
language: "en"
topics:
  - "limits-and-continuity"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q16.py"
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
$$\lim_{x\to 0}\frac{\tan 3x}{x}$$

## Hint

Use $\lim_{u\to 0}\frac{\tan u}{u} = 1$ (or $\tan u = \frac{\sin u}{u}\cdot\frac{u}{\cos u}$).

## Solution

Write
$$\frac{\tan 3x}{x} = 3\cdot\frac{\tan 3x}{3x}.$$
With $u = 3x \to 0$ and $\tan u/u \to 1$,
$$\lim_{x\to 0}\frac{\tan 3x}{x} = 3\lim_{u\to 0}\frac{\tan u}{u} = \boxed{3}.$$
