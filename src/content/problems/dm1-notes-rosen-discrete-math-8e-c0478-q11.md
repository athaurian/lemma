---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q11"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 11
question_label: "11"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q11.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many ways are there to choose eight coins from a piggy bank containing 100 identical pennies and 80 identical nickels?

## Hint

Only the numbers of pennies and nickels matter, so count the nonnegative solutions of $p + n = 8$. Check that the capacities 100 and 80 do not bind.

## Solution

Let $p$ be the number of pennies and $n$ the number of nickels chosen. Because the coins of each type are identical, a choice is determined by the pair $(p,n)$ with

$$p + n = 8, \qquad 0 \le p \le 100, \qquad 0 \le n \le 80.$$

By stars and bars the number of nonnegative solutions of $p + n = 8$ is

$$\binom{8+2-1}{2-1} = \binom{9}{1} = \boxed{9}.$$

The capacity limits remove none of them: $p \le 8 \le 100$ and $n = 8-p \le 8 \le 80$. Hence there are $9$ ways.
