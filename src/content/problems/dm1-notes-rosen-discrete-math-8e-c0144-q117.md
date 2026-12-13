---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q117"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 66
question_label: "66"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 169)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

66. How many elements does the successor of a set with $n$ elements have?

## Hint

The successor adds the single new element $A$ to $A$. Can $A$ already be an element of $A$?

## Solution

The successor $A \cup \{A\}$ has $n + 1$ elements.

Reason: by the axiom of foundation no set is an element of itself, so $A \notin A$; the new element $A$ in $\{A\}$ is therefore not among the $n$ elements of $A$, and $|A \cup \{A\}| = \boxed{n + 1}$.
