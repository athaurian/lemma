---
id: "calc1-notes-varberg-calculus-c0431-q162"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 162
question_label: "Problem Set 8.4 #28"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q162.py"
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

$$\int_2^4 \frac{dx}{4x-x^2}$$

## Hint

$4x-x^2=x(4-x)$ vanishes at $x=4$; use partial fractions.

## Solution

$$\frac{1}{x(4-x)}=\frac14\left(\frac1x+\frac{1}{4-x}\right).$$

Then

$$\int_2^4\frac{dx}{4x-x^2}=\lim_{t\to4^-}\frac14\left[\ln x-\ln(4-x)\right]_2^{t}.$$

As $t\to4^-$, $-\ln(4-t)\to\infty$, so the integral diverges.
