---
id: "calc1-notes-varberg-calculus-c0318-q114"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Sample Test Problems"
paper_slug: "varberg-calculus-5-7-sample-test"
question_number: 33
question_label: "33"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0318-q114.py"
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

33. Find $G'(x)$ for each function $G$.

(a) $G(x)=\int_1^x\sin^2 z\,dz$  (b) $G(x)=\int_x^{x+1} f(z)\,dz$  (c) $G(x)=\frac1x\int_0^x f(z)\,dz$  (d) $G(x)=\int_0^x\left(\int_0^u f(t)\,dt\right)du$  (e) $G(x)=\int_0^{g(x)}\frac{d}{du}g(u)\,du$  (f) $G(x)=\int_0^{-x}f(-t)\,dt$

## Hint

Use the Fundamental Theorem with the chain rule, plus the quotient rule where an $x$ appears outside the integral.

## Solution

(a) $\boxed{\sin^2x}$.

(b) $\boxed{f(x+1)-f(x)}$.

(c) $\boxed{\frac{f(x)}{x}-\frac{1}{x^2}\int_0^x f(z)dz}$.

(d) $\boxed{\int_0^x f(t)dt}$.

(e) $g(g(x))-g(0)$, so $G'(x) = \boxed{g'(g(x))g'(x)}$.

(f) $\boxed{-f(x)}$.
