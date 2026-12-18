---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q047"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.1 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s51"
question_number: 47
question_label: "47"
points: null
language: "en"
topics:
  - "mathematical-induction"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 352)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Devise a greedy algorithm that uses the minimum number of towers possible to provide cell service to $d$ buildings located at positions $x_1, x_2, \ldots, x_d$ from the start of the road. [Hint: At each step, go as far as possible along the road before adding a tower so as not to leave any buildings without coverage.]

## Hint

Sort the buildings by position. The leftmost uncovered building forces a tower within one mile of it, and placing that tower as far right as possible cannot hurt.

## Solution

Assume the positions are sorted, $x_1 \le x_2 \le \cdots \le x_d$. The following greedy algorithm is optimal:

```
towers = 0
i = 1
while i <= d:
    place a tower at x_i + 1
    towers += 1
    skip every building x_j with x_j <= x_i + 2
    i = index of the first building not skipped
return towers
```

The tower at $x_i + 1$ serves every building in $[x_i, x_i+2]$, which includes the leftmost uncovered building $x_i$ and every building within one mile to its right. Optimality is proved in Exercise 48.
