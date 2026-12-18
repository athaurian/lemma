---
id: "calc1-notes-varberg-calculus-c0318-q120"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q120.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 326)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

39. How large must $n$ be for the Trapezoidal Rule in order to approximate $\int_1^2\frac{1}{1+x^4}\,dx$ with an error no larger than $0.0001$?

## Hint

Use $|E_n|\le\frac{(b-a)^3}{12n^2}\max|f''|$ with $\max|f''|\approx 1.4695$.

## Solution

$$\frac{1.4695}{12n^2}\le 0.0001 \Rightarrow n^2 \ge 1224.6 \Rightarrow n \ge 34.99,$$

so $n=\boxed{35}$ suffices.
