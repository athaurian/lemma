---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q091"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 13
question_label: "6.2 Exercise 13"
points: null
language: "en"
topics:
  - "counting-rules"
proposed_topics:
  - "pigeonhole-principle"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 449)"
rubric_files: []
has_diagram: false
---

## Problem

Let $(x_i, y_i, z_i)$, $i = 1, 2, 3, 4, 5, 6, 7, 8, 9$, be a set of nine distinct points with integer coordinates in $xyz$ space. Show that the midpoint of at least one pair of these points has integer coordinates.

## Hint

There are $2^3 = 8$ parity classes for triples of coordinates.

## Solution

Each point falls into one of $2^3 = 8$ parity classes according to the parities of $x, y, z$. With nine points and eight classes, two points share a class, so each coordinate sum is even and the midpoint has integer coordinates.
