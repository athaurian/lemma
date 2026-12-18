---
id: "calc1-notes-varberg-calculus-c0318-q118"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 37
question_label: "37"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q118.py"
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

37. Approximate $\int_1^2\frac{1}{1+x^4}\,dx$ using the Trapezoidal Rule with $n=8$, and give an upper bound for the absolute value of the error.

## Hint

Use $|E_n|\le\frac{(b-a)^3}{12n^2}\max|f''|$, with $\max_{[1,2]}|f''| \approx 1.4695$.

## Solution

$T_8 = \frac{0.231888+0.176741}{2} \approx \boxed{0.204315}$.

Since $\max_{[1,2]}|f''| = 1.4695$ (at $x\approx 1.17$),

$$|E_8| \le \frac{1}{12\cdot 64}(1.4695) \approx \boxed{0.00191}.$$

The actual error is about $0.00116$.
