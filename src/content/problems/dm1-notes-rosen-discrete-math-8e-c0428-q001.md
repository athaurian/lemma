---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q001"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 1
question_label: "6.1 Exercise 1"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q001.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 439)"
rubric_files: []
has_diagram: false
---

## Problem

There are 18 mathematics majors and 325 computer science majors at a college.

a) In how many ways can two representatives be picked so that one is a mathematics major and the other is a computer science major?

b) In how many ways can one representative be picked who is either a mathematics major or a computer science major?

## Hint

Part (a) uses the product rule because the two choices are made in sequence and are of different kinds. Part (b) uses the sum rule because the two kinds of representative are disjoint alternatives.

## Solution

a) Pick the mathematics major first ($18$ ways), then the computer science major ($325$ ways). By the product rule there are $18 \cdot 325 = \boxed{5850}$ ways.

b) The two groups are disjoint, so by the sum rule there are $18 + 325 = \boxed{343}$ ways.
