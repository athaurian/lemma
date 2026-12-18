---
id: "calc1-notes-varberg-calculus-c0378-q130"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.2"
paper_slug: "calc1-notes-varberg-calculus-c0378-7-2"
question_number: 72
question_label: "72"
points: null
language: "en"
topics:
  - "integration-techniques"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0378-q130.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 387-388)"
rubric_files: []
has_diagram: false
---

## Problem

Evaluate $\int \cot x\csc^2 x\,dx$ by parts in two different ways: (a) by differentiating $\cot x$, (b) by differentiating $\csc x$, (c) show that the two results are equivalent up to a constant.

## Hint

For (a) take $u = \cot x$, $dv = \csc^2 x\,dx$. For (b) take $u = \csc x$, $dv = \cot x\csc x\,dx$.

## Solution

(a) With $u = \cot x$, $dv = \csc^2 x\,dx$: $v = -\cot x$, so $I = -\cot^2 x - \int\cot x\csc^2 x\,dx$, hence $I = \boxed{-\frac{\cot^2 x}{2} + C}$. (b) With $u = \csc x$, $dv = \cot x\csc x\,dx$: $v = -\csc x$, so $I = -\csc^2 x - \int\cot x\csc^2 x\,dx$, hence $I = \boxed{-\frac{\csc^2 x}{2} + C}$. (c) Since $\csc^2 x = 1+\cot^2 x$, the two antiderivatives differ by the constant $\frac{1}{2}$, so they are equivalent up to a constant.
