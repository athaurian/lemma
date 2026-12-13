---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q037"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 37
question_label: "37"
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

37. How many different elements does $A \times B$ have if $A$ has $m$ elements and $B$ has $n$ elements?

## Hint

Each element of $A \times B$ is determined by a choice of first coordinate ($m$ options) and a choice of second coordinate ($n$ options).

## Solution

$A \times B$ has $\boxed{m \cdot n}$ elements.

Reason: every element of $A \times B$ is a pair $(a, b)$ with $a \in A$ and $b \in B$. There are $m$ choices for $a$ and, independently, $n$ choices for $b$, giving $m n$ distinct pairs (they are distinct because ordered pairs are equal only when both coordinates agree).
