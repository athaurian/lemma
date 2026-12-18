---
id: "calc1-notes-varberg-calculus-c0318-q074"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Chapter Review Concepts Test"
paper_slug: "varberg-calculus-5-7-concepts-test"
question_number: 39
question_label: "39"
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

39. If $f$ is continuous on $[a,b]$, then $\left|\int_a^b f(x)\,dx\right| \le \int_a^b |f(x)|\,dx$.

## Hint

Look for a counterexample first; if none exists, prove the assertion.

## Solution

$-|f(x)| \le f(x) \le |f(x)|$ and the integral preserves inequalities, so $-\int|f| \le \int f \le \int|f|$, i.e. $|\int f| \le \int|f|$.
