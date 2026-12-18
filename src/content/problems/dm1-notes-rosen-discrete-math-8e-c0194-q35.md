---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q35"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 35
question_label: "2.4 #35"
points: null
language: "en"
topics:
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 202)"
has_diagram: false
---

## Problem

Show that $\sum_{j=1}^{n} (a_j - a_{j-1}) = a_n - a_0$, where $a_0, a_1, \dots, a_n$ is a sequence of real numbers. This type of sum is called telescoping.

## Hint

Write out the sum and observe that every interior term appears once with a plus sign and once with a minus sign.

## Solution

Expand the sum:

$$
\sum_{j=1}^{n} (a_j - a_{j-1}) = (a_1 - a_0) + (a_2 - a_1) + (a_3 - a_2) + \cdots + (a_n - a_{n-1}).
$$

For each $1 \le j \le n-1$, the term $a_j$ occurs twice: as $+a_j$ from the $j$th parenthesis and as $-a_j$ from the $(j+1)$st. All these cancel. What remains is $-a_0$ from the first parenthesis and $+a_n$ from the last, so the sum equals $a_n - a_0$.
