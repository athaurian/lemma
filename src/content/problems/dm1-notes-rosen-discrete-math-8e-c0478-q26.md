---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q26"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q26.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to distribute 15 distinguishable objects into five distinguishable boxes so that the boxes have one, two, three, four, and five objects in them, respectively.

## Hint

Choose the contents of each box in turn with a multinomial coefficient.

## Solution

Fill the box that receives one object, then the box that receives two, and so on:

$$\binom{15}{1}\binom{14}{2}\binom{12}{3}\binom{9}{4}\binom{5}{5} = \frac{15!}{1!\,2!\,3!\,4!\,5!} = \boxed{37837800}.$$
