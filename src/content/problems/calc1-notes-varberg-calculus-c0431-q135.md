---
id: "calc1-notes-varberg-calculus-c0431-q135"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Purcell, Rigdon, Calculus Early Transcendentals (Chapter 8)"
paper_slug: "varberg-calculus-ch08"
question_number: 135
question_label: "Problem Set 8.4 #1"
points: null
language: "en"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 1
question_format: "open"
correct_choice: null
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0431-q135.py"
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

Evaluate the improper integral or show that it diverges.

$$\int_1^3 \frac{dx}{(x-1)^{1/3}}$$

## Hint

The integrand is infinite at $x=1$. Since the exponent $1/3<1$, expect convergence.

## Solution

The integrand is unbounded at $x=1$. For $t>1$,

$$\int_t^3 (x-1)^{-1/3}dx=\left[\frac32(x-1)^{2/3}\right]_t^3=\frac32\,2^{2/3}-\frac32(t-1)^{2/3}\longrightarrow \frac32\,2^{2/3}.$$

As $t\to 1^+$ the integral converges to $\boxed{\dfrac32\,2^{2/3}}$.
