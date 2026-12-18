---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q60"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 60
question_label: "60"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q60.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to distribute five balls into seven boxes if each box must have at most one ball in it if

a) both the balls and boxes are labeled?

b) the balls are labeled, but the boxes are unlabeled?

c) the balls are unlabeled, but the boxes are labeled?

d) both the balls and boxes are unlabeled?

## Hint

At most one ball per box means five distinct boxes get one ball each. Decide separately whether the balls and the boxes are distinguishable.

## Solution

**a)** Both labeled: assign each of the 5 distinct balls to a distinct box, which is an injection from balls to boxes: $7 \cdot 6 \cdot 5 \cdot 4 \cdot 3 = \frac{7!}{2!} = \boxed{2520}$.

**b)** Balls labeled, boxes unlabeled: only the set of 5 occupied boxes matters, and the balls are automatically placed one per box: $\binom{7}{5} = \boxed{21}$.

**c)** Balls unlabeled, boxes labeled: choose which 5 of the 7 boxes receive a ball: $\binom{7}{5} = \boxed{21}$.

**d)** Both unlabeled: the occupied boxes form a 5-element set and the balls are identical, so all choices are equivalent: $\boxed{1}$.
