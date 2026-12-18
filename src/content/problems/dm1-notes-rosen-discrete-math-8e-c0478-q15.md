---
id: "dm1-notes-rosen-discrete-math-8e-c0478-q15"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 6.5 Exercises (pp. 478-480)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0478"
question_number: 15
question_label: "15"
points: null
language: "en"
topics:
  - "permutations-and-combinations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0478-q15.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 478)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

How many solutions are there to the equation

$$x_1 + x_2 + x_3 + x_4 + x_5 = 21,$$

where $x_i$, $i = 1, 2, 3, 4, 5$, is a nonnegative integer such that

a) $x_1 \ge 1$?

b) $x_i \ge 2$ for $i = 1, 2, 3, 4, 5$?

c) $0 \le x_1 \le 10$?

d) $0 \le x_1 \le 3$, $1 \le x_2 < 4$, and $x_3 \ge 15$?

## Hint

Substitute new variables to remove lower bounds, and use inclusion-exclusion for upper bounds. Every part reduces to stars and bars.

## Solution

The unrestricted equation has $\binom{21+5-1}{5-1} = \binom{25}{4} = 12650$ solutions.

**a)** Let $y_1 = x_1 - 1$. Then $y_1 + x_2 + x_3 + x_4 + x_5 = 20$ with all variables nonnegative, so there are $\binom{20+4}{4} = \binom{24}{4} = \boxed{10626}$ solutions.

**b)** Subtracting 2 from each variable leaves $y_1 + \cdots + y_5 = 21 - 10 = 11$, so there are $\binom{11+4}{4} = \binom{15}{4} = \boxed{1365}$ solutions.

**c)** Count all solutions and remove those with $x_1 \ge 11$. After $y_1 = x_1 - 11$, the latter satisfy $y_1 + x_2 + \cdots + x_5 = 10$, which has $\binom{10+4}{4} = \binom{14}{4} = 1001$ solutions. This gives $12650 - 1001 = \boxed{11649}$ solutions.

**d)** Set $x_3' = x_3 - 15$ and $y_2 = x_2 - 1$. Then

$$x_1 + y_2 + x_4 + x_5 + x_3' = 21 - 15 - 1 = 5,$$

with $x_1 \le 3$ and $y_2 \le 2$. Without those upper bounds there are $\binom{5+4}{4} = \binom{9}{4} = 126$ solutions. Removing $x_1 \ge 4$ leaves a sum of 1, with $\binom{1+4}{4} = 5$ solutions. Removing $y_2 \ge 3$ leaves a sum of 2, with $\binom{2+4}{4} = 15$ solutions. No solution has both $x_1 \ge 4$ and $y_2 \ge 3$, since $4 + 3 > 5$. Hence there are $126 - 5 - 15 = \boxed{106}$ solutions.
