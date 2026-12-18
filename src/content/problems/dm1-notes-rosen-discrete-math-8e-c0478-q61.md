---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q61"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 61
question_label: "61"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q61.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to distribute five balls into three boxes if each box must have at least one ball in it if

a) both the balls and boxes are labeled?

b) the balls are labeled, but the boxes are unlabeled?

c) the balls are unlabeled, but the boxes are labeled?

d) both the balls and boxes are unlabeled?

## Hint

Each box must be nonempty. Use surjections for labeled boxes, Stirling numbers for unlabeled boxes, stars and bars for identical balls, and partitions when everything is identical.

## Solution

**a)** Both labeled: surjections from 5 balls onto 3 boxes, by inclusion-exclusion:

$$3^5 - 3 \cdot 2^5 + 3 \cdot 1^5 = 243 - 96 + 3 = \boxed{150}.$$

**b)** Balls labeled, boxes unlabeled: partitions of the 5 balls into exactly 3 nonempty blocks:

$$S(5,3) = \boxed{25}.$$

**c)** Balls unlabeled, boxes labeled: positive solutions of $x_1+x_2+x_3 = 5$:

$$\binom{5-1}{3-1} = \binom{4}{2} = \boxed{6}.$$

**d)** Both unlabeled: partitions of 5 into exactly 3 parts:

$$3+1+1, \qquad 2+2+1,$$

so there are $\boxed{2}$.
