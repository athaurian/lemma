---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q112"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 61
question_label: "61"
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

61. What is the bit string corresponding to the difference of two sets?

## Hint

A bit string represents a subset of a fixed ordered universe. For $A - B$, which elements must have bit 1?

## Solution

If the bit strings of $A$ and $B$ (over the same ordered universe $U$) are $x_A$ and $x_B$, then the bit string of $A - B$ is $\boxed{x_A \text{ AND } \text{NOT } x_B}$: its $i$th bit is 1 exactly when the $i$th bit of $A$ is 1 and the $i$th bit of $B$ is 0, i.e. when the $i$th element lies in $A$ but not in $B$.
