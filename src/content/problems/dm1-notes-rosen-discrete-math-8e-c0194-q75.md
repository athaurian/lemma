---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q75"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 75
question_label: "2.5 #27"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q70
has_diagram: false
---

## Problem

Show that the union of a countable number of countable sets is countable.

## Hint

List each set in the family and let the pair $(i, j)$ index the $j$th element of the $i$th set. The set of pairs $\mathbb{Z}^+ \times \mathbb{Z}^+$ is countable, and an image of a countable set is countable.

## Solution

Let $A_1, A_2, \dots$ be a countable family of countable sets. For each $i$, list the elements of $A_i$ as $a_{i1}, a_{i2}, \dots$ (if $A_i$ is finite, repeat its last element or omit the missing indices).

Define $g: \mathbb{Z}^+ \times \mathbb{Z}^+ \to \bigcup_{i} A_i$ by $g(i, j) = a_{ij}$. Every element of the union lies in some $A_i$ and hence equals some $a_{ij}$, so $g$ is onto.

The set $\mathbb{Z}^+ \times \mathbb{Z}^+$ is countable (Exercise 28), and the image of a countable set under an onto function is countable (Exercise 22). Hence the union is countable.
