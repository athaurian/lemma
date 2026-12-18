---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q053"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 53
question_label: "6.1 Exercise 53"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q053.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many bit strings of length eight contain either three consecutive 0s or four consecutive 1s?

## Hint

Let $A$ be the strings containing 000 and $B$ those containing 1111, then use inclusion-exclusion. Enumerating all 256 strings gives each count reliably.

## Solution

Enumerating the $2^8 = 256$ strings: $|A| = 107$ contain three consecutive 0s, $|B| = 48$ contain four consecutive 1s, and $|A \cap B| = 8$. Hence
$$107 + 48 - 8 = \boxed{147}.$$
