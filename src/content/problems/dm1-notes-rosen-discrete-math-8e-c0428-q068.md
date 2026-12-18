---
id: "dm1-notes-rosen-discrete-math-8e-c0428-q068"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.1 - The Basics of Counting"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0428"
question_number: 68
question_label: "6.1 Exercise 68"
points: null
language: "en"
topics:
  - "counting-rules"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0428-q068.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 442)"
rubric_files: []
has_diagram: false
---

## Problem

Use a tree diagram to find the number of ways that the World Series can occur, where the first team that wins four games out of seven wins the series.

## Hint

For one champion, the final game is a win and among the first games it has exactly three wins. Sum $\binom{k}{3}$ for $k = 3, \ldots, 6$ and double.

## Solution

Fix the champion. If the series ends after $k+1$ games ($k = 3, \ldots, 6$), the champion had exactly 3 wins in the first $k$ games and wins the last one: $\binom{k}{3}$ possibilities. Summing over $k$ gives $1 + 4 + 10 + 20 = 35$ for one champion, and doubling for the two possible champions gives $\boxed{70}$.
