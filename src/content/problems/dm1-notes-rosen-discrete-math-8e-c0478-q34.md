---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q34"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 34
question_label: "34"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q34.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many different strings can be made from the letters in AARDVARK, using all the letters, if all three As must be consecutive?

## Hint

Glue the three A's into one block, then arrange the block with the other five letters, which include two R's.

## Solution

AARDVARK has 8 letters: three A's, two R's, one D, one V, one K. Treat the three consecutive A's as a single block AAA. The block together with R, R, D, V, K gives 6 objects, of which the two R's are identical. The number of arrangements is

$$\frac{6!}{2!} = \boxed{360}.$$
