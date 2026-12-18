---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q077"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 77
question_label: "6.1 Exercise 77"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q077.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 443)"
rubric_files: []
has_diagram: false
---

## Problem

How many diagonals does a convex polygon with $n$ sides have? (Recall that a polygon is convex if every line segment connecting two points in the interior or boundary of the polygon lies entirely within this set and that a diagonal of a polygon is a line segment connecting two vertices that are not adjacent.)

## Hint

Count all pairs of vertices and subtract the $n$ sides.

## Solution

A convex polygon with $n$ vertices has $\binom{n}{2}$ pairs of vertices, and each pair determines either a side or a diagonal. There are $n$ sides, so the number of diagonals is
$$\binom{n}{2} - n = \frac{n(n-1)}{2} - n = \boxed{\frac{n(n-3)}{2}}.$$
