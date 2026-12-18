---
id: "calc1-notes-varberg-calculus-c0428-q07"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 62
question_label: "7.9 Review Exercise 62"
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
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q07.py"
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
$$\frac{dy}{dx} - ay = e^{ax}.$$

## Hint

First-order linear with constant coefficient. Multiply by $e^{-ax}$ and notice the left side collapses to a derivative.

## Solution

The integrating factor is $\mu(x) = e^{\int(-a)\,dx} = e^{-ax}$. Multiplying through,
$$e^{-ax}\frac{dy}{dx} - a e^{-ax} y = 1, \qquad \left(y e^{-ax}\right)' = 1.$$
Integrating, $y e^{-ax} = x + C$, so
$$y = \boxed{(x + C)e^{ax}}.$$
Check: $y' = e^{ax} + a(x+C)e^{ax}$ and $ay = a(x+C)e^{ax}$, so $y' - ay = e^{ax}$.
