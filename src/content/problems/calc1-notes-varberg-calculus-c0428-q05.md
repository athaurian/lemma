---
id: "calc1-notes-varberg-calculus-c0428-q05"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 60
question_label: "7.9 Review Exercise 60"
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
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q05.py"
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
$$\frac{dy}{dx} - \frac{x^2 - 2y}{x} = 0.$$

## Hint

Rewrite it in standard linear form $y' + P(x)y = Q(x)$ and use the integrating factor.

## Solution

Distributing the quotient,
$$\frac{dy}{dx} + \frac{2}{x}y = x.$$
This is first-order linear with $P(x) = 2/x$, so an integrating factor is
$$\mu(x) = e^{\int 2/x\,dx} = x^2.$$
Multiplying through, $(x^2 y)' = x^3$, hence
$$x^2 y = \frac{x^4}{4} + C, \qquad y = \boxed{\frac{x^2}{4} + \frac{C}{x^2}}.$$
Check: $y' = x/2 - 2C/x^3$ and $y' + 2y/x = x/2 - 2C/x^3 + x/2 + 2C/x^3 = x$.
