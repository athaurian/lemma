---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q129"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.3 Exercises (Functions)"
paper_slug: "rosen-dm-8e-s2.3"
question_number: 3
question_label: "3"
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

3. Determine whether $f$ is a function from the set of all bit strings to the set of integers if

a) $f(S)$ is the position of a 0 bit in $S$.

b) $f(S)$ is the number of 1 bits in $S$.

c) $f(S)$ is the smallest integer $i$ such that the $i$th bit of $S$ is 1 and $f(S) = 0$ when $S$ is the empty string, the string with no bits.

## Hint

Ask two questions of each rule: is a value always defined, and is it unique? A string with several 0 bits, or with no 0 bit, decides (a).

## Solution

a) Not a function: if $S$ has several 0 bits it is unclear which position is meant, and if $S$ has no 0 bit (e.g. $S = 1$) no value is defined.

b) A function: every bit string has a well-defined number of 1 bits (0 for the empty string).

c) Not a function: the empty string gets 0, but a string with no 1 bit at all (e.g. $S = 000$) has no smallest $i$ with the $i$th bit equal to 1, so no value is assigned.
