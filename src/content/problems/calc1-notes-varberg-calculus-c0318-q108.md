---
id: "calc1-notes-varberg-calculus-c0318-q108"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q108.py"
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 325)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes:
  - "Part (f) is not determined by the given data unless g is assumed odd; the solution states this."
---

## Problem

27. If $\int_0^1 f(x)\,dx = 4$, $\int_0^2 f(x)\,dx = 2$, and $\int_0^2 g(x)\,dx = -3$, evaluate each integral.

(a) $\int_1^2 f(x)\,dx$  (b) $\int_1^0 f(x)\,dx$  (c) $\int_0^2 3f(u)\,du$  (d) $\int_0^2 [2g(x)-3f(x)]\,dx$  (e) $\int_0^{-2} f(-x)\,dx$  (f) $\int_{-2}^0 g(x)\,dx$

## Hint

Use additivity, reversal of limits, linearity, and symmetry (the statement of the problem does not say f is even or g is odd, so use the substitution $u=-x$).

## Solution

(a) $2-4 = \boxed{-2}$.

(b) $\boxed{-4}$.

(c) $3\cdot 2 = \boxed{6}$.

(d) $2(-3)-3(2) = \boxed{-12}$.

(e) With $u=-x$: $\int_0^{-2}f(-x)dx = -\int_0^2 f(u)du = \boxed{-2}$.

(f) No symmetry of $g$ is given, so $\int_{-2}^0 g$ cannot be determined from the data. (It would be $-5$ only if $g$ were odd.)
