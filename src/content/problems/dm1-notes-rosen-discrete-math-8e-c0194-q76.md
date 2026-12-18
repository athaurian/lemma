---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q76"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 76
question_label: "2.5 #28"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Show that the set $\mathbb{Z}^+ \times \mathbb{Z}^+$ is countable.

## Hint

List the pairs by increasing value of $m + n$, and within one diagonal in a fixed order. Every pair lies on exactly one diagonal.

## Solution

Arrange the pairs in a triangular array by diagonals $m + n = d$:

$$
(1,1) \mid (1,2), (2,1) \mid (1,3), (2,2), (3,1) \mid (1,4), (2,3), (3,2), (4,1) \mid \cdots
$$

The diagonal $d$ contains exactly $d - 1$ pairs, so each diagonal is finite. Listing the diagonals one after another produces a sequence indexed by $1, 2, 3, \dots$ in which every pair $(m, n) \in \mathbb{Z}^+ \times \mathbb{Z}^+$ appears exactly once. This is a one-to-one correspondence with $\mathbb{Z}^+$, so $\mathbb{Z}^+ \times \mathbb{Z}^+$ is countably infinite.
