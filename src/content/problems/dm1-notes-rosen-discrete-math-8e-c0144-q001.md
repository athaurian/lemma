---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q001"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 1
question_label: "1"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q001.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 154)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

1. List the members of these sets.

a) $\{x \mid x \text{ is a real number such that } x^2 = 1\}$

b) $\{x \mid x \text{ is a positive integer less than } 12\}$

c) $\{x \mid x \text{ is the square of an integer and } x < 100\}$

d) $\{x \mid x \text{ is an integer such that } x^2 = 2\}$

## Hint

Apply each defining predicate in turn. For (a) solve the equation over the reals, for (c) remember that a negative integer and its positive counterpart have the same square.

## Solution

a) The real solutions of $x^2 = 1$ are $x = -1$ and $x = 1$, so the set is $\boxed{\{-1, 1\}}$.

b) The positive integers below 12 are $1, 2, \ldots, 11$, so the set is $\boxed{\{1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11\}}$.

c) The integer squares below 100 are $0^2, 1^2, \ldots, 9^2$ (since $10^2 = 100$ is not below 100), so the set is $\boxed{\{0, 1, 4, 9, 16, 25, 36, 49, 64, 81\}}$.

d) No integer squares to 2, because $1^2 = 1 < 2 < 4 = 2^2$, so the set is $\boxed{\emptyset}$.
