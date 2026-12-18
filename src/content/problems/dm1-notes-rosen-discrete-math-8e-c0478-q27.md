---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q27"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 27
question_label: "27"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q27.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many positive integers less than 1,000,000 have the sum of their digits equal to 19?

## Hint

Write each number as a 6-digit string with leading zeros allowed. Count digit strings with sum 19, using inclusion-exclusion for the upper bound of 9 per digit.

## Solution

Every integer from 1 to 999999 is a 6-digit string $d_1d_2\cdots d_6$ with $0 \le d_i \le 9$, and the string 000000 has digit sum 0, so it never contributes. Count solutions of

$$d_1 + \cdots + d_6 = 19, \qquad 0 \le d_i \le 9.$$

Without the upper bound there are $\binom{19+5}{5} = \binom{24}{5} = 42504$ solutions. If one digit exceeds 9, set $d_i' = d_i - 10$ and the sum becomes 9, with $\binom{9+5}{5} = \binom{14}{5} = 2002$ solutions for each of the 6 digits. Two digits cannot both exceed 9 because $19 - 20 < 0$. Hence the count is

$$42504 - 6 \cdot 2002 = 42504 - 12012 = \boxed{30492}.$$
