---
id: "calc1-notes-varberg-calculus-c0318-q109"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q109.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

28. Evaluate each integral.

(a) $\int_0^4 |x-1|\,dx$  (b) $\int_0^4 \lfloor x\rfloor\,dx$  (c) $\int_0^4 (x-\lfloor x\rfloor)^2\,dx$

Hint: In parts (a) and (b), first sketch a graph.

## Hint

Split at the points where the integrand changes formula.

## Solution

(a) $\int_0^1(1-x)dx+\int_1^4(x-1)dx = \frac12+\frac92 = \boxed{5}$.

(b) $\int_0^1 0+\int_1^2 1+\int_2^3 2+\int_3^4 3 = \boxed{6}$.

(c) On $[k,k+1]$, $x-\lfloor x\rfloor = x-k$, so the integral is $4\int_0^1 t^2dt = \boxed{\frac43}$.
