---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q007"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 7
question_label: "7"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q007.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. Determine whether each of these pairs of sets are equal.

a) $\{1, 3, 3, 3, 5, 5, 5, 5, 5\}$, $\{5, 3, 1\}$

b) $\{\{1\}\}$, $\{1, \{1\}\}$

c) $\emptyset$, $\{\emptyset\}$

## Hint

Sets ignore order and repetition: $\{1, 3, 3, 3\}$ has the same elements as $\{1, 3\}$. Two sets are equal exactly when they have the same elements.

## Solution

a) Equal: repetition and order do not matter, and both sets have elements $1, 3, 5$.

b) Not equal: $\{\{1\}\}$ has the single element $\{1\}$, while $\{1, \{1\}\}$ has the two elements $1$ and $\{1\}$ (in particular $1 \in \{1, \{1\}\}$ but $1 \notin \{\{1\}\}$).

c) Not equal: $\emptyset$ has no elements, while $\{\emptyset\}$ has exactly one element, namely $\emptyset$.
