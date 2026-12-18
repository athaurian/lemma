---
id: "calc1-notes-varberg-calculus-c0428-q04"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 59
question_label: "7.9 Review Exercise 59"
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
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q04.py"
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
$$\frac{dy}{dx} + \frac{y}{x} = 0.$$

## Hint

Separate the variables, or note that the left side is a first-order linear form with integrating factor $x$.

## Solution

Separate the variables:
$$\frac{dy}{y} = -\frac{dx}{x}.$$
Integrating both sides gives $\ln|y| = -\ln|x| + C$, hence $|y| = e^C/|x|$ and
$$y = \boxed{\frac{C_1}{x}}.$$
Check: $y' = -C_1/x^2$, so $y' + y/x = -C_1/x^2 + C_1/x^2 = 0$. The solution is valid on any interval not containing $x=0$.
