---
id: "calc1-notes-varberg-calculus-c0431-q104"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 104
question_label: "Problem Set 8.3 #13"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q104.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 448)"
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

$$\int_2^{\infty} \frac{\ln x}{x^2}\,dx$$

## Hint

Integrate by parts with $u=\ln x$, $dv=x^{-2}dx$.

## Solution

Integration by parts with $u=\ln x$, $dv=x^{-2}dx$, $v=-1/x$:

$$\int_2^{\infty}\frac{\ln x}{x^2}dx=\left[-\frac{\ln x}{x}\right]_2^{\infty}+\int_2^{\infty}\frac{dx}{x^2}=0+\frac{\ln 2}{2}+\left[-\frac1x\right]_2^{\infty}=\frac{\ln 2}{2}+\frac12=\boxed{\frac{1+\ln 2}{2}}.$$

The integral converges to $\dfrac{1+\ln 2}{2}$.
