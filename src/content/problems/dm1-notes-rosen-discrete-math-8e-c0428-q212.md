---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q212"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.4 - Binomial Coefficients and Identities"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 37
question_label: "6.4 Exercise 37"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
proposed_topics:
  - "binomial-coefficients"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q212.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 468)"
rubric_files: []
has_diagram: false
---

## Problem

In this exercise we will count the number of paths in the $xy$ plane between the origin $(0,0)$ and point $(m,n)$, where $m$ and $n$ are nonnegative integers, such that each path is made up of a series of steps, where each step is a move one unit to the right or a move one unit upward. (No moves to the left or downward are allowed.) Two such paths from $(0,0)$ to $(5,3)$ are illustrated here.

a) Show that each path of the type described can be represented by a bit string consisting of $m$ 0s and $n$ 1s, where a 0 represents a move one unit to the right and a 1 represents a move one unit upward.

b) Conclude from part (a) that there are $\binom{m+n}{m}$ paths of the desired type.

## Hint

A path is a sequence of $m+n$ steps, $m$ of them right and $n$ up; the bit string records the order.

## Solution

a) Read the path from start to end and write 0 for each right step and 1 for each upward step. The path has exactly $m$ right steps and $n$ upward steps, so the string has $m$ 0s and $n$ 1s. Conversely, any such string determines a unique path: starting at $(0,0)$, follow the steps in order. The two constructions are inverse to each other.

b) The number of paths equals the number of strings with $m$ 0s and $n$ 1s (bit strings of length $m+n$ with $m$ zeros), which is $\binom{m+n}{m}$.
