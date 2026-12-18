---
id: "calc1-notes-varberg-calculus-c0431-q253"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 253
question_label: "Problem Set 8.5 Sample Test #36"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 2
question_format: "open"
correct_choice: null
verification: "self-derived"
verification_script: null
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

$$\int_{-\infty}^{\infty}x^2e^{-x^3}\,dx$$

## Hint

As $x\to-\infty$, $x^2e^{-x^3}\to\infty$ because $-x^3\to+\infty$.

## Solution

As $x\to-\infty$, $-x^3\to+\infty$, so $e^{-x^3}\to\infty$ and $x^2e^{-x^3}\to\infty$. Since the integrand does not tend to 0 on $(-\infty,0]$, the integral

$$\int_{-\infty}^{\infty}x^2e^{-x^3}dx$$

diverges. (Indeed $\int_0^b x^2e^{-x^3}dx=\frac13(1-e^{-b^3})$ converges, but the left half is infinite.)
