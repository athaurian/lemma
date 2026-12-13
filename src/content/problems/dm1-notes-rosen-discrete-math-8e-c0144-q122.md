---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q122"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 71
question_label: "71"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q122.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

71. Find $J(A, B)$ and $d_J(A, B)$ for these pairs of sets.

a) $A = \{1, 3, 5\}$, $B = \{2, 4, 6\}$

b) $A = \{1, 2, 3, 4\}$, $B = \{3, 4, 5, 6\}$

c) $A = \{1, 2, 3, 4, 5, 6\}$, $B = \{1, 2, 3, 4, 5, 6\}$

d) $A = \{1\}$, $B = \{1, 2, 3, 4, 5, 6\}$

## Hint

Use $J(A, B) = |A \cap B| / |A \cup B|$ and $d_J(A, B) = 1 - J(A, B)$, with $J(\emptyset, \emptyset) = 1$. Count the common elements and the elements in at least one set.

## Solution

a) $A \cap B = \emptyset$, $A \cup B = \{1, \ldots, 6\}$: $J = 0/6 = \boxed{0}$, $d_J = \boxed{1}$.

b) $A \cap B = \{3, 4\}$ (2 elements), $A \cup B = \{1, \ldots, 6\}$ (6 elements): $J = 2/6 = \boxed{1/3}$, $d_J = \boxed{2/3}$.

c) $A = B$: $J = 6/6 = \boxed{1}$, $d_J = \boxed{0}$.

d) $A \cap B = \{1\}$ (1 element), $A \cup B = \{1, \ldots, 6\}$ (6 elements): $J = \boxed{1/6}$, $d_J = \boxed{5/6}$.
