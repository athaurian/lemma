---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q20"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q20.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many solutions are there to the inequality

$$x_1 + x_2 + x_3 \le 11,$$

where $x_1$, $x_2$, and $x_3$ are nonnegative integers? [Hint: Introduce an auxiliary variable $x_4$ such that $x_1 + x_2 + x_3 + x_4 = 11$.]

## Hint

Use the slack variable suggested in the problem: $x_4 = 11 - (x_1+x_2+x_3) \ge 0$ turns the inequality into an equation.

## Solution

Introduce $x_4 = 11 - x_1 - x_2 - x_3$. Then $x_4 \ge 0$ exactly when $x_1 + x_2 + x_3 \le 11$, and the inequality becomes

$$x_1 + x_2 + x_3 + x_4 = 11, \qquad x_i \ge 0.$$

By stars and bars this has

$$\binom{11 + 4 - 1}{4 - 1} = \binom{14}{3} = \boxed{364}$$

solutions.
