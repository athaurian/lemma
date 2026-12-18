---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q035"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 35
question_label: "6.1 Exercise 35"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q035.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many one-to-one functions are there from a set with five elements to sets with the following number of elements?

a) 4

b) 5

c) 6

d) 7

## Hint

A one-to-one function assigns distinct values to the five domain elements, so it is a 5-permutation of the codomain.

## Solution

A one-to-one function from a 5-element set to an $n$-element set is an ordered choice of 5 distinct values, so there are $P(n, 5)$ of them (and none when $n < 5$).

a) $P(4, 5) = \boxed{0}$

b) $P(5, 5) = \boxed{120}$

c) $P(6, 5) = \boxed{720}$

d) $P(7, 5) = \boxed{2520}$

For example $P(7,5) = 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3 = 2520$.
