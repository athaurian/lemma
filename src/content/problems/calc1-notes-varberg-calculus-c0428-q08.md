---
id: "calc1-notes-varberg-calculus-c0428-q08"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 63
question_label: "7.9 Review Exercise 63"
points: null
language: "en"
topics:
  - "indefinite-integrals"
  - "integration-techniques"
proposed_topics:
  - "differential-equations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q08.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book prints the instruction once for the whole exercise set; it is repeated in the statement so the problem stands alone."
  - "The book prints no answer key for the review exercises, so the result was checked with SymPy."
---

## Problem

Solve the differential equation
$$\frac{dy}{dx} - 2y = e^{x}.$$

## Hint

First-order linear with constant coefficient. Use the integrating factor $e^{-2x}$.

## Solution

With integrating factor $\mu(x) = e^{-2x}$,
$$e^{-2x}\frac{dy}{dx} - 2e^{-2x}y = e^{-x}, \qquad \left(y e^{-2x}\right)' = e^{-x}.$$
Integrating, $y e^{-2x} = -e^{-x} + C$, so
$$y = \boxed{-e^{x} + C e^{2x}}.$$
Check: $y' = -e^x + 2C e^{2x}$ and $2y = -2e^x + 2C e^{2x}$, so $y' - 2y = e^x$.
