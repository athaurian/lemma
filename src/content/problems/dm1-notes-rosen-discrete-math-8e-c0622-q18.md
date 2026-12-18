---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q18"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 18
question_label: "18"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q18.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0622-q03
---

## Problem

A relation $R$ is called asymmetric if $(a, b) \in R$ implies that $(b, a) \notin R$.

18. Which relations in Exercise 3 are asymmetric?

## Hint

An asymmetric relation is irreflexive and contains no pair together with its reverse. A relation with any diagonal pair or any two-way pair fails.

## Solution

Checking the six relations of Exercise 3:

- a) fails because $(2, 3)$ and $(3, 2)$ are both present.
- b) fails because $(1, 2)$ and $(2, 1)$ are both present.
- c) fails because $(2, 4)$ and $(4, 2)$ are both present.
- d) $\{(1, 2), (2, 3), (3, 4)\}$ is asymmetric, since no pair has its reverse in the set.
- e) fails because $(1, 1)$ is present.
- f) fails because $(1, 3)$ and $(3, 1)$ are both present.

Only relation d) is asymmetric.
