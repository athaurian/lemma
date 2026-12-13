---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q133"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 7
question_label: "7"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 185)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

7. Find the domain and range of these functions.

a) the function that assigns to each pair of positive integers the maximum of these two integers

b) the function that assigns to each positive integer the number of the digits 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 that do not appear as decimal digits of the integer

c) the function that assigns to a bit string the number of times the block 11 appears

d) the function that assigns to a bit string the numerical position of the first 1 in the string and that assigns the value 0 to a bit string consisting of all 0s

## Hint

For (b): a positive integer with $k$ distinct digits leaves $10 - k$ digits unused. For (d) the position is counted from the left, starting at 1.

## Solution

a) Domain: pairs of positive integers; range: the positive integers.

b) Domain: positive integers; range: $\{0, 1, \ldots, 9\}$ (e.g. 1234567890 uses all ten digits and gives 0, while a one-digit number gives 9).

c) Domain: all bit strings; range: the nonnegative integers (0 for strings with no block 11).

d) Domain: all bit strings; range: the nonnegative integers (0 for the all-zeros string; the position of the first 1 otherwise).
