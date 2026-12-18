---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q53"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 53
question_label: "53"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q53.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to distribute six distinguishable objects into four indistinguishable boxes so that each of the boxes contains at least one object?

## Hint

This is the Stirling number of the second kind $S(6,4)$: partitions of six objects into exactly four nonempty blocks.

## Solution

Count the surjections from 6 objects onto 4 labeled boxes and divide by $4!$, since the boxes are indistinguishable:

$$S(6,4) = \frac{1}{4!}\sum_{j=0}^{4}(-1)^j\binom{4}{j}(4-j)^6 = \frac{4096 - 4 \cdot 729 + 6 \cdot 64 - 4}{24} = \frac{1560}{24} = \boxed{65}.$$
