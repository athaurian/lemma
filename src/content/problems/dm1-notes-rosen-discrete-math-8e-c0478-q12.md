---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q12"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 12
question_label: "12"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q12.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many different combinations of pennies, nickels, dimes, quarters, and half dollars can a piggy bank contain if it has 20 coins in it?

## Hint

A combination is fixed by the five coin counts. Count the nonnegative integer solutions of one linear equation.

## Solution

Let $x_1, x_2, x_3, x_4, x_5$ be the numbers of pennies, nickels, dimes, quarters, and half dollars. A combination of 20 coins satisfies

$$x_1 + x_2 + x_3 + x_4 + x_5 = 20, \qquad x_i \ge 0.$$

By stars and bars, distributing 20 identical coins among 5 distinguishable types gives

$$\binom{20 + 5 - 1}{5 - 1} = \binom{24}{4} = \boxed{10626}$$

combinations.
