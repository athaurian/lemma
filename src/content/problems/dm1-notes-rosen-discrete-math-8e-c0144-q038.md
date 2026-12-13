---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q038"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 38
question_label: "38"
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

38. How many different elements does $A \times B \times C$ have if $A$ has $m$ elements, $B$ has $n$ elements, and $C$ has $p$ elements?

## Hint

Apply the counting argument for pairs twice: $A \times B \times C = (A \times B) \times C$ up to regrouping of coordinates.

## Solution

$A \times B \times C$ has $\boxed{m n p}$ elements, since there are $m$ choices for the first coordinate, $n$ for the second and $p$ for the third, and triples are distinct exactly when some coordinate differs.
