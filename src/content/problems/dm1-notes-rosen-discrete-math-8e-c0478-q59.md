---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q59"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 59
question_label: "59"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q59.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 480)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to pack nine identical DVDs into three indistinguishable boxes so that each box contains at least two DVDs?

## Hint

Both DVDs and boxes are identical, so count partitions of 9 into exactly three parts, each at least 2.

## Solution

The valid packings are the partitions of 9 into exactly three parts with minimum part 2:

$$5+2+2, \qquad 4+3+2, \qquad 3+3+3.$$

There are $\boxed{3}$ packings.
