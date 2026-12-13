---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q131"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 5
question_label: "5"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 184)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

5. Find the domain and range of these functions. Note that in each case, to find the domain, determine the set of elements assigned values by the function.

a) the function that assigns to each bit string the number of ones in the string minus the number of zeros in the string

b) the function that assigns to each bit string twice the number of zeros in that string

c) the function that assigns the number of bits left over when a bit string is split into bytes (which are blocks of 8 bits)

d) the function that assigns to each positive integer the largest perfect square not exceeding this integer

## Hint

For each rule identify the legal inputs and which outputs can occur. For (a) and (b), what values can a difference or an even count take? For (c) think of the remainder modulo 8.

## Solution

a) Domain: all bit strings; range: all integers $\boxed{\mathbb{Z}}$ (a string with $k$ ones and $m$ zeros gives $k - m$, and every integer occurs, e.g. 0 gives $-1$, 1 gives $1$, empty gives 0).

b) Domain: all bit strings; range: the even nonnegative integers $\boxed{\{0, 2, 4, \ldots\}}$.

c) Domain: all bit strings; range: $\boxed{\{0, 1, \ldots, 7\}}$ (the length modulo 8).

d) Domain: the positive integers; range: the perfect squares $\boxed{\{1, 4, 9, 16, \ldots\}}$ (at $n = k^2$ the value is $k^2$).
