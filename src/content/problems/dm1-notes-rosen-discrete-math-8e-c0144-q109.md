---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q109"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 58
question_label: "58"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0144-q109.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

58. Suppose that the universal set is $U = \{1, 2, 3, 4, 5, 6, 7, 8, 9, 10\}$. Express each of these sets with bit strings where the $i$th bit in the string is 1 if $i$ is in the set and 0 otherwise.

a) $\{3, 4, 5\} \quad$ b) $\{1, 3, 6, 10\} \quad$ c) $\{2, 3, 4, 7, 8, 9\}$

## Hint

Write ten bits, in positions 1 through 10, setting position $i$ to 1 exactly when $i$ belongs to the set.

## Solution

a) $\{3, 4, 5\}$: positions 3, 4, 5 set: $\boxed{0011100000}$.

b) $\{1, 3, 6, 10\}$: $\boxed{1010010001}$.

c) $\{2, 3, 4, 7, 8, 9\}$: $\boxed{0111001110}$.
