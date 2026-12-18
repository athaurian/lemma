---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q28"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q28.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many positive integers less than 1,000,000 have exactly one digit equal to 9 and have a sum of digits equal to 13?

## Hint

Choose the position of the single 9, then distribute the remaining digit sum over the other five positions.

## Solution

Write each integer as a 6-digit string with leading zeros allowed. Choose the position of the unique 9: 6 choices. The other five digits are between 0 and 9 and must sum to $13 - 9 = 4$. Since 4 does not exceed 9, no upper bound binds, and the number of solutions is

$$\binom{4 + 5 - 1}{5 - 1} = \binom{8}{4} = 70.$$

The total is $6 \cdot 70 = \boxed{420}$. Every such string contains a 9, so it represents a positive integer.
