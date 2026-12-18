---
id: "calc1-notes-varberg-calculus-c0431-q254"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 254
question_label: "Problem Set 8.5 Sample Test #37"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q254.py"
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

$$\int_{-3}^{3}\frac{x\,dx}{\sqrt{9-x^2}}$$

## Hint

The integrand is infinite at $\pm3$; substitute $u=9-x^2$ on each half.

## Solution

With $u=9-x^2$, $du=-2x\,dx$:

$$\int_0^3\frac{x\,dx}{\sqrt{9-x^2}}=\left[-\sqrt{9-x^2}\right]_0^3=3,$$

$$\int_{-3}^0\frac{x\,dx}{\sqrt{9-x^2}}=\left[-\sqrt{9-x^2}\right]_{-3}^0=-3.$$

Both halves converge, so

$$\int_{-3}^{3}\frac{x\,dx}{\sqrt{9-x^2}}=\boxed{0}.$$
