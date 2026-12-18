---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q31"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 31
question_label: "31"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q31.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The condition \"at least two 0 bits following each 1 bit\" is read as two 0s appearing somewhere after each 1, not necessarily immediately after it."
---

## Problem

How many different bit strings can be transmitted if the string must begin with a 1 bit, must include three additional 1 bits (so that a total of four 1 bits is sent), must include a total of 12 0 bits, and must have at least two 0 bits following each 1 bit?

## Hint

The string begins with a 1. Split the 12 zeros into the runs after each 1, and observe that only the run after the last 1 must be checked.

## Solution

Write the string as $1\,0^{z_1}\,1\,0^{z_2}\,1\,0^{z_3}\,1\,0^{z_4}$ with $z_i \ge 0$ and $\sum z_i = 12$. This representation is unique, and it covers every string that begins with 1, has four 1s, and has 12 zeros.

The zeros following the $i$-th 1 are $z_i + z_{i+1} + \cdots + z_4$. Since these sums decrease as $i$ increases, the condition "at least two 0 bits following each 1" holds for every 1 exactly when $z_4 \ge 2$, the condition for the last 1.

Set $z_4' = z_4 - 2 \ge 0$. Then $z_1 + z_2 + z_3 + z_4' = 10$, which has

$$\binom{10 + 4 - 1}{4 - 1} = \binom{13}{3} = \boxed{286}$$

solutions.
