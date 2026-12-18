---
id: "calc1-notes-varberg-calculus-c0318-q110"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q110.py"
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

29. Suppose that $f(x)=f(-x)$, $f(x)\le 0$, $g(-x)=-g(x)$, $\int_0^2 f(x)\,dx = -4$, and $\int_0^2 g(x)\,dx = 5$. Evaluate each integral.

(a) $\int_{-2}^2 f(x)\,dx$  (b) $\int_{-2}^2 |f(x)|\,dx$  (c) $\int_{-2}^2 g(x)\,dx$  (d) $\int_{-2}^2 [f(x)+f(-x)]\,dx$  (e) $\int_0^2 [2g(x)+3f(x)]\,dx$  (f) $\int_{-2}^0 g(x)\,dx$

## Hint

$f$ is even, $g$ is odd, and $f\le 0$ gives $|f|=-f$.

## Solution

(a) $2(-4) = \boxed{-8}$.

(b) $2\int_0^2|f| = 2\cdot 4 = \boxed{8}$.

(c) $\boxed{0}$ (odd on a symmetric interval).

(d) The integrand is $2f(x)$: $2(-8) = \boxed{-16}$.

(e) $2(5)+3(-4) = \boxed{-2}$.

(f) $g$ odd gives $\int_{-2}^0 g = -\int_0^2 g = \boxed{-5}$.
