---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q16"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 16
question_label: "16"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q16.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many solutions are there to the equation

$$x_1 + x_2 + x_3 + x_4 + x_5 + x_6 = 29,$$

where $x_i$, $i = 1, 2, 3, 4, 5, 6$, is a nonnegative integer such that

a) $x_i > 1$ for $i = 1, 2, 3, 4, 5, 6$?

b) $x_1 \ge 1$, $x_2 \ge 2$, $x_3 \ge 3$, $x_4 \ge 4$, $x_5 > 5$, and $x_6 \ge 6$?

c) $x_1 \le 5$?

d) $x_1 < 8$ and $x_2 > 8$?

## Hint

Remove lower bounds by substitution and upper bounds by subtracting the complement. Each part is a stars-and-bars count over six variables.

## Solution

The unrestricted equation has $\binom{29+6-1}{6-1} = \binom{34}{5} = 278256$ solutions.

**a)** $x_i > 1$ means $x_i \ge 2$. Subtracting 2 from each of the six variables leaves a sum of $29 - 12 = 17$, so there are $\binom{17+5}{5} = \binom{22}{5} = \boxed{26334}$ solutions.

**b)** The lower bounds sum to $1 + 2 + 3 + 4 + 6 + 6 = 22$, since $x_5 > 5$ means $x_5 \ge 6$. The remaining sum is 7, so there are $\binom{7+5}{5} = \binom{12}{5} = \boxed{792}$ solutions.

**c)** Remove the solutions with $x_1 \ge 6$. Those satisfy $y_1 + x_2 + \cdots + x_6 = 23$ after $y_1 = x_1 - 6$, giving $\binom{23+5}{5} = \binom{28}{5} = 98280$ solutions. This leaves $278256 - 98280 = \boxed{179976}$ solutions.

**d)** First impose $x_2 \ge 9$, which leaves a sum of 20 over six variables, with $\binom{20+5}{5} = \binom{25}{5} = 53130$ solutions. Remove those with $x_1 \ge 8$, which leaves a sum of 12, with $\binom{12+5}{5} = \binom{17}{5} = 6188$ solutions. This leaves $53130 - 6188 = \boxed{46942}$ solutions.
