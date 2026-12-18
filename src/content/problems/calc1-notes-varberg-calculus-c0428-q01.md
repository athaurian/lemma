---
id: "calc1-notes-varberg-calculus-c0428-q01"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Section 7.9 Chapter Review"
paper_slug: "calc1-notes-varberg-calculus-c0428"
question_number: 56
question_label: "7.9 Review Exercise 56"
points: null
language: "en"
topics:
  - "derivatives"
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0428-q01.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 428)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The book is stored in ~/Library, outside the course archive, so source_files keeps its absolute path. The PDF page 428 is printed page 423 of the book."
  - "The book prints no answer key for the review exercises, so the result was checked with SymPy."
---

## Problem

Evaluate the first two derivatives of the sine integral
$$\operatorname{Si}(x) = \int_0^x \frac{\sin t}{t}\,dt.$$

## Hint

Differentiate the integral with the Fundamental Theorem of Calculus, then differentiate the result with the quotient rule.

## Solution

The integrand $\sin t/t$ is continuous on $(0,\infty)$ with a removable singularity at $t=0$ (since $\sin t/t \to 1$), so the Fundamental Theorem of Calculus applies directly:

$$\operatorname{Si}'(x) = \boxed{\frac{\sin x}{x}}.$$

Differentiating again with the quotient rule,

$$\operatorname{Si}''(x) = \boxed{\frac{x\cos x - \sin x}{x^2}}.$$
