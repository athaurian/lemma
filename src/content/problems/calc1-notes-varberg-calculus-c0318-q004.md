---
id: "calc1-notes-varberg-calculus-c0318-q004"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.6 - Concepts Review"
paper_slug: "varberg-calculus-5-6-concepts"
question_number: 4
question_label: "4"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "short-answer"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 322)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

If $f$ is positive and concave up, then the Trapezoidal Rule will always give a value for $\int_a^b f(x)\,dx$ that is too _____.

## Hint

On a concave-up graph the chord between two points lies above the curve.

## Solution

Because $f$ is concave up, each trapezoid chord lies above the graph of $f$, so every trapezoid overestimates the area under the curve. Equivalently, $E_n = -\frac{(b-a)^3}{12n^2}f''(c) < 0$ when $f'' > 0$, so the approximation $T_n = \int_a^b f + (-E_n)$ is larger than the integral. It is too large.
