---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q47"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 47
question_label: "47"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q47.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways can $n$ books be placed on $k$ distinguishable shelves

a) if the books are indistinguishable copies of the same title?

b) if no two books are the same, and the positions of the books on the shelves matter?

## Hint

Part (a) is stars and bars. For part (b), generalize the insertion argument: the $j$-th book can be placed to the right of any shelf marker or earlier book.

## Solution

**a)** Distribute $n$ identical books among $k$ shelves:

$$\boxed{\binom{n + k - 1}{k - 1}}.$$

**b)** Place the distinct books one at a time. The first book has $k$ positions, to the right of one of the $k$ shelf markers. After $j-1$ books are placed, there are $k + j - 1$ terms, so book $j$ has $k + j - 1$ positions. The product is

$$k(k+1)\cdots(k+n-1) = \boxed{\frac{(n+k-1)!}{(k-1)!}}.$$

This also equals $\binom{n+k-1}{k-1} n!$, the number of ways to choose the shelf counts and then order the books.
