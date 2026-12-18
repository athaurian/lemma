---
id: "calc1-notes-varberg-calculus-c0428-q06"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 61
question_label: "7.9 Review Exercise 61"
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
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q06.py"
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
$$\frac{dy}{dx} + 2x(y-1) = 0, \qquad y = 3 \text{ when } x = 0.$$

## Hint

The equation is separable once you divide by $y-1$, and the initial condition fixes the constant.

## Solution

Separate the variables:
$$\frac{dy}{y-1} = -2x\,dx.$$
Integrating, $\ln|y-1| = -x^2 + C$, so
$$y = 1 + A e^{-x^2}.$$
The initial condition $y(0) = 3$ gives $3 = 1 + A$, so $A = 2$ and
$$y = \boxed{1 + 2e^{-x^2}}.$$
Check: $y' = -4x e^{-x^2}$ and $2x(y-1) = 4x e^{-x^2}$, so $y' + 2x(y-1) = 0$.
