---
id: "calc1-notes-varberg-calculus-c0428-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 57
question_label: "7.9 Review Exercise 57"
points: null
language: "en"
topics:
  - "derivatives"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q02.py"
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

Evaluate the first two derivatives of
$$G(x) = \int_0^{x^2} \cos 2t\,dt.$$

## Hint

The upper limit is a function of $x$, so the Fundamental Theorem of Calculus comes with the chain rule.

## Solution

Write the upper limit as $u = x^2$. By the Fundamental Theorem of Calculus and the chain rule,

$$G'(x) = \cos(2x^2)\cdot \frac{du}{dx} = \cos(2x^2)\cdot 2x = \boxed{2x\cos(2x^2)}.$$

Differentiating again with the product rule and the chain rule,

$$G''(x) = 2\cos(2x^2) + 2x\left(-\sin(2x^2)\cdot 4x\right) = \boxed{2\cos(2x^2) - 8x^2\sin(2x^2)}.$$
