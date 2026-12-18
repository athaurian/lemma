---
id: "calc1-notes-varberg-calculus-c0399-q142"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals (Varberg): Problem Set 7.6"
paper_slug: "calc1-notes-varberg-calculus-c0399-7-6"
question_number: 57
question_label: "57"
points: null
language: "en"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 415)"
rubric_files: []
has_diagram: false
---

## Problem

Over what intervals (on the nonnegative side of the number line) is the error function increasing? Concave up?

## Hint

Use $\operatorname{erf}^{\prime}(x) = \frac{2}{\sqrt\pi}e^{-x^2}$ and differentiate again.

## Solution

$\operatorname{erf}^{\prime}(x) = \frac{2}{\sqrt\pi}e^{-x^2} > 0$ for all $x\ge 0$, so erf is increasing on $\boxed{[0,\infty)}$. $\operatorname{erf}^{\prime\prime}(x) = -\frac{4x}{\sqrt\pi}e^{-x^2} < 0$ for $x>0$, so it is never concave up on the nonnegative side (it is concave down on $(0,\infty)$).
