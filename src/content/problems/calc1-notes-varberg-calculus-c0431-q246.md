---
id: "calc1-notes-varberg-calculus-c0431-q246"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 246
question_label: "Problem Set 8.5 Sample Test #29"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q246.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 454)"
rubric_files: []
references: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

$$\int_2^{\infty}\frac{dx}{x(\ln x)^2}$$

## Hint

Substitute $u=\ln x$.

## Solution

With $u=\ln x$, $du=dx/x$:

$$\int_2^{\infty}\frac{dx}{x(\ln x)^2}=\int_{\ln2}^{\infty}\frac{du}{u^2}=\boxed{\frac{1}{\ln 2}}.$$
