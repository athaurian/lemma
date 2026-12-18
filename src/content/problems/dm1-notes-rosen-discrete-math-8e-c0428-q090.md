---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q090"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.2 - The Pigeonhole Principle"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 12
question_label: "6.2 Exercise 12"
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

Let $(x_i, y_i)$, $i = 1, 2, 3, 4, 5$, be a set of five distinct points with integer coordinates in the $xy$ plane. Show that the midpoint of the line joining at least one pair of these points has integer coordinates.

## Hint

Classify each point by the parities of its two coordinates.

## Solution

Each point $(x, y)$ falls into one of the four parity classes (even, even), (even, odd), (odd, even), (odd, odd). With five points and four classes, two points $(x_i, y_i)$ and $(x_j, y_j)$ share the same class, so $x_i + x_j$ and $y_i + y_j$ are both even. The midpoint is
$$\left(\frac{x_i + x_j}{2}, \frac{y_i + y_j}{2}\right),$$
which has integer coordinates.
