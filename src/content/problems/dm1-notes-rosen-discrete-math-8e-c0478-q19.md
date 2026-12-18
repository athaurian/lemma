---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q19"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q19.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that a large family has 14 children, including two sets of identical triplets, three sets of identical twins, and two individual children. How many ways are there to seat these children in a row of chairs if the identical triplets or twins cannot be distinguished from one another?

## Hint

The 14 children form groups of indistinguishable children: two groups of three and three groups of two. Count arrangements of a multiset.

## Solution

The 14 seats hold two identical triplets, three identical pairs of twins, and two distinct individuals. Treating each set of identical siblings as an indistinguishable group, the number of seatings is

$$\frac{14!}{3!\,3!\,2!\,2!\,2!} = \frac{87178291200}{6 \cdot 6 \cdot 2 \cdot 2 \cdot 2} = \boxed{302702400}.$$
