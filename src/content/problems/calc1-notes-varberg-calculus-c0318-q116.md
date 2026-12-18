---
id: "calc1-notes-varberg-calculus-c0318-q116"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 35
question_label: "35"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q116.py"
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

35. Show that if $f(x)=\int_{2x}^{5x}\frac{dt}{t}$, then $f$ is a constant function on $(0,\infty)$.

## Hint

Differentiate with the Fundamental Theorem and the chain rule.

## Solution

For $x>0$, $f'(x) = \frac{5}{5x}-\frac{2}{2x} = \frac1x-\frac1x = 0$, so $f$ is constant. Explicitly $f(x) = \ln\frac{5x}{2x} = \boxed{\ln\frac52}$.
