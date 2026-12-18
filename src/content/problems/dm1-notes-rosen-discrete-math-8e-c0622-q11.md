---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 11
question_label: "11"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q11.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0622-q03
---

## Problem

A relation $R$ on the set $A$ is irreflexive if for every $a \in A$, $(a, a) \notin R$. That is, $R$ is irreflexive if no element in $A$ is related to itself.

11. Which relations in Exercise 3 are irreflexive?

## Hint

A relation on $\{1, 2, 3, 4\}$ is irreflexive exactly when it contains none of $(1, 1), (2, 2), (3, 3), (4, 4)$.

## Solution

Checking the six relations of Exercise 3 for diagonal pairs:

- a) contains $(2, 2)$ and $(3, 3)$, not irreflexive.
- b) contains all four diagonal pairs, not irreflexive.
- c) $\{(2, 4), (4, 2)\}$ has no diagonal pair, irreflexive.
- d) $\{(1, 2), (2, 3), (3, 4)\}$ has no diagonal pair, irreflexive.
- e) is the full diagonal relation, not irreflexive.
- f) $\{(1, 3), (1, 4), (2, 3), (2, 4), (3, 1), (3, 4)\}$ has no diagonal pair, irreflexive.

The irreflexive relations are c), d), and f).
