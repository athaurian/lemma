---
id: "calc1-notes-varberg-calculus-c0318-q058"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Chapter Review Concepts Test"
paper_slug: "varberg-calculus-5-7-concepts-test"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "definite-integrals"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "self-derived"
verification_script: null
rubric_typo_suspected: false
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 324)"
rubric_files: []
also_appeared_in: []
duplicate_of: null
has_diagram: false
diagram_fallback: false
has_illegible: false
audit_notes: []
---

## Problem

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

23. The antiderivatives of odd functions are even functions.

## Hint

Look for a counterexample first; if none exists, prove the assertion.

## Solution

If $f$ is odd, then $F(x) = \int_0^x f(t)\,dt$ satisfies $F(-x) = \int_0^{-x}f = -\int_{-x}^0 f$, and with $u=-t$ this equals $\int_0^x f(u)\,du = F(x)$. Every antiderivative is $F+C$, also even.
