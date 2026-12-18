---
id: "calc1-notes-varberg-calculus-c0431-q163"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 163
question_label: "Problem Set 8.4 #29"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q163.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (PDF p. 452)"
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

$$\int_1^e \frac{dx}{x\ln x}$$

## Hint

The integrand is infinite at $x=1$; substitute $u=\ln x$.

## Solution

With $u=\ln x$, $du=dx/x$:

$$\int_1^e\frac{dx}{x\ln x}=\int_0^1\frac{du}{u}=\boxed{\infty}.$$

The integral diverges.
