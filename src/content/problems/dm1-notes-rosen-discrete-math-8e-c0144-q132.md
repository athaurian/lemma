---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q132"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 6
question_label: "6"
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

6. Find the domain and range of these functions.

a) the function that assigns to each pair of positive integers the first integer of the pair

b) the function that assigns to each positive integer its largest decimal digit

c) the function that assigns to a bit string the number of ones minus the number of zeros in the string

d) the function that assigns to each positive integer the largest integer not exceeding the square root of the integer

e) the function that assigns to a bit string the longest string of ones in the string

## Hint

For (d) find the largest $k$ with $k \le \sqrt{n}$, i.e. $k^2 \le n$. For (e) the output is itself a bit string, so the range is a set of strings.

## Solution

a) Domain: pairs of positive integers; range: the positive integers (both coordinates can appear first).

b) Domain: positive integers; range: $\boxed{\{0, 1, \ldots, 9\}}$ (e.g. 10 gives 1, 9 gives 9).

c) Domain: all bit strings; range: all integers $\boxed{\mathbb{Z}}$.

d) Domain: positive integers; range: the positive integers $\boxed{\{1, 2, 3, \ldots\}}$ ($\lfloor \sqrt{n} \rfloor \ge 1$ for $n \ge 1$, and every $k$ occurs at $n = k^2$).

e) Domain: all bit strings; range: the bit strings of the form $11\cdots1$, i.e. $\boxed{\{1^k \mid k \ge 0\}}$ (including the empty string).
