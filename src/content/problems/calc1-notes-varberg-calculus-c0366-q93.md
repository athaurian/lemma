---
id: "calc1-notes-varberg-calculus-c0366-q93"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg, Calculus Early Transcendentals - Chapter 6 Applications of the Integral - 6.8 Chapter Review - Concepts Test"
paper_slug: "calc1-notes-varberg-calculus-c0366"
question_number: 14
question_label: "6.8 Concepts Test 14"
points: null
language: "en"
topics:
  - "integral-applications"
difficulty: 2
question_format: "true-false"
choices:
  - key: "true"
    text: "True"
  - key: "false"
    text: "False"
correct_choice: "true"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-notes-varberg-calculus-c0366-q93.py"
source_files:
  - "/home/renowned/Library/Dale Varberg/Calculus Early Transcendentals_ Pearson New International Edition (266)/Calculus Early Transcendentals_ Pearson Ne - Dale Varberg.pdf (p. 370)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

The centroid of the region bounded by $y = \cos x$, $y = 0$, $x = 0$, and $x = 2\pi$ is at $(\pi, 0)$.

Respond with true or false to each of the following assertions. Be prepared to justify your answer.

## Hint

The region between $\cos x$ and the $x$-axis on $[0,2\pi]$ is invariant under a half-turn about $(\pi,0)$.

## Solution

**True.** The region is symmetric under the rotation $(x,y)\mapsto(2\pi-x,-y)$, which is a half-turn about $(\pi,0)$: $\cos(2\pi-x) = \cos x$ and the interval $[0,2\pi]$ maps to itself. A region invariant under a half-turn has its centroid at the center of symmetry, so the centroid is $(\pi,0)$.
