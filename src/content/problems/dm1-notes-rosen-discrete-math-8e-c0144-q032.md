---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q032"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 32
question_label: "32"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

32. Suppose that $A \times B = \emptyset$, where $A$ and $B$ are sets. What can you conclude?

## Hint

If both sets were nonempty, you could build an ordered pair from one element of each.

## Solution

You can conclude that $A = \emptyset$ or $B = \emptyset$ (possibly both).

Indeed, if $A \ne \emptyset$ and $B \ne \emptyset$, choose $a \in A$ and $b \in B$; then $(a, b) \in A \times B$, contradicting $A \times B = \emptyset$. Conversely, if $A = \emptyset$ or $B = \emptyset$, there is no pair to form, so $A \times B = \emptyset$.
