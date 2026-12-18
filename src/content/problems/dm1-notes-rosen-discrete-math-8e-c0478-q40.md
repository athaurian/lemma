---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q40"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q40.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 479)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

A professor packs her collection of 40 issues of a mathematics journal in four boxes with 10 issues per box. How many ways can she distribute the journals if

a) each box is numbered, so that they are distinguishable?

b) the boxes are identical, so that they cannot be distinguished?

## Hint

Choose 10 issues for each box in turn. In part (b), the four boxes are interchangeable, so divide by the number of orderings of the boxes.

## Solution

The 40 issues are distinct.

**a)** Fill the numbered boxes one at a time:

$$\binom{40}{10}\binom{30}{10}\binom{20}{10}\binom{10}{10} = \frac{40!}{(10!)^4} = \boxed{4705360871073570227520}.$$

**b)** Any packing into identical boxes is counted $4!$ times in part (a), once for each ordering of the boxes. Thus the count is

$$\frac{40!}{(10!)^4\,4!} = \boxed{196056702961398759480}.$$
