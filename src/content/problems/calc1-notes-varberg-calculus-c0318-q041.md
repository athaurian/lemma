---
id: "calc1-notes-varberg-calculus-c0318-q041"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Calculus Early Transcendentals 5.7 - Chapter Review Concepts Test"
paper_slug: "varberg-calculus-5-7-concepts-test"
question_number: 6
question_label: "6"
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
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 323)"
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

6. If $s = -16t^2+v_0t$ gives the height at time $t$ of a ball thrown straight up from the surface of the earth with velocity $v_0$ at time $t=0$, then the ball will hit the ground with velocity $-v_0$.

## Hint

Look for a counterexample first; if none exists, prove the assertion.

## Solution

The ball is at the ground when $s=0$: $t(v_0-16t)=0$, so $t=v_0/16$ (besides $t=0$). The velocity is $v(t)=s'(t)=-32t+v_0$, hence $v(v_0/16) = -2v_0+v_0 = \boxed{-v_0}$.
