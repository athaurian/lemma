---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q037"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 37
question_label: "6.1 Exercise 37"
points: null
language: "en"
topics:
  - "counting-rules"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q037.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 441)"
rubric_files: []
has_diagram: false
---

## Problem

How many functions are there from the set $\{1, 2, \ldots, n\}$, where $n$ is a positive integer, to the set $\{0, 1\}$

a) that are one-to-one?

b) that assign 0 to both 1 and $n$?

c) that assign 1 to exactly one of the positive integers less than $n$?

## Hint

Count binary assignments satisfying each condition. For (a) note a one-to-one map into a 2-element set needs $n \le 2$.

## Solution

a) For $n = 1$ both functions are one-to-one. For $n \ge 2$ there are no one-to-one functions into a 2-element set.

b) For $n \ge 2$ the values at $1$ and $n$ are fixed at 0 and the other $n-2$ elements are free: $\boxed{2^{n-2}}$.

c) Exactly one of $1, \ldots, n-1$ maps to 1 ($n-1$ choices) and the value at $n$ is free ($2$ choices): $\boxed{2(n-1)}$ for $n \ge 2$ (and $0$ for $n = 1$).
