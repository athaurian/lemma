---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q113"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 62
question_label: "62"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

62. What is the bit string corresponding to the symmetric difference of two sets?

## Hint

An element is in $A \oplus B$ when it is in exactly one of the two sets, i.e. when the two bits differ.

## Solution

The bit string of $A \oplus B$ is the bitwise XOR of the bit strings of $A$ and $B$: its $i$th bit is 1 exactly when the $i$th bits of $A$ and $B$ differ, i.e. when the $i$th element lies in exactly one of the two sets.
