---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q126"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 75
question_label: "75"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q126.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

75. The intersection of two fuzzy sets $S$ and $T$ is the fuzzy set $S \cap T$, where the degree of membership of an element in $S \cap T$ is the minimum of the degrees of membership of this element in $S$ and in $T$. Find the fuzzy set $F \cap R$ of rich and famous people.

Context: $F = \{0.6\ \text{Alice}, 0.9\ \text{Brian}, 0.4\ \text{Fred}, 0.1\ \text{Oscar}, 0.5\ \text{Rita}\}$ is the fuzzy set of famous people and $R = \{0.4\ \text{Alice}, 0.8\ \text{Brian}, 0.2\ \text{Fred}, 0.9\ \text{Oscar}, 0.7\ \text{Rita}\}$ the fuzzy set of rich people.

## Hint

Take the minimum of the two degrees for each person.

## Solution

$F \cap R = \boxed{\{0.4\ \text{Alice}, 0.8\ \text{Brian}, 0.2\ \text{Fred}, 0.1\ \text{Oscar}, 0.5\ \text{Rita}\}}$ (for each person the smaller of the two degrees).
