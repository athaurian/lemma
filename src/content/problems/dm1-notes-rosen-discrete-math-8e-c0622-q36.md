---
id: dm1-notes-rosen-discrete-math-8e-c0622-q36
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 36
question_label: '36'
points: null
language: en
topics:
- functions-and-sequences
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)
has_diagram: false
has_illegible: false
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0622-q34
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0622-q37
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q37
- dm1-notes-rosen-discrete-math-8e-c0622-q35
---

## Problem

36. Find

    a) $R_1 \circ R_1$. b) $R_1 \circ R_2$.

    c) $R_1 \circ R_3$. d) $R_1 \circ R_4$.

    e) $R_1 \circ R_5$. f) $R_1 \circ R_6$.

    g) $R_2 \circ R_3$. h) $R_3 \circ R_3$.

(Here $R_1, \dots, R_6$ are the relations on $\mathbb{R}$ defined in Exercise 34.)

## Hint

$(a, c) \in R_i \circ R_j$ iff some $b$ satisfies $(a, b) \in R_i$ and $(b, c) \in R_j$. The real numbers are dense and unbounded, so a middle element can usually be chosen freely. When the result is $\mathbb{R}^2$, exhibit a $b$ for every pair $(a, c)$.

## Solution

a) $R_1 \circ R_1 = \{(a, c) \mid \exists b\, (a > b > c)\} = \{(a, c) \mid a > c\} = \boxed{R_1}$. If $a > c$, take $b = (a+c)/2$.

b) $R_1 \circ R_2 = \{(a, c) \mid \exists b\, (a > b \text{ and } b \geq c)\} = \{(a, c) \mid a > c\} = \boxed{R_1}$. If $a > c$, take $b = (a+c)/2$, then $b \geq c$.

c) $R_1 \circ R_3 = \{(a, c) \mid \exists b\, (a > b \text{ and } b < c)\} = \boxed{\mathbb{R}^2}$. For any $a, c$, take $b < \min(a, c)$.

d) $R_1 \circ R_4 = \{(a, c) \mid \exists b\, (a > b \text{ and } b \leq c)\} = \boxed{\mathbb{R}^2}$. If $a > c$ take $b = c$, otherwise take $b < a$.

e) $R_1 \circ R_5 = \{(a, c) \mid \exists b\, (a > b \text{ and } b = c)\} = \{(a, c) \mid a > c\} = \boxed{R_1}$.

f) $R_1 \circ R_6 = \{(a, c) \mid \exists b\, (a > b \text{ and } b \neq c)\} = \boxed{\mathbb{R}^2}$. Choose $b < a$ with $b \neq c$.

g) $R_2 \circ R_3 = \{(a, c) \mid \exists b\, (a \geq b \text{ and } b < c)\} = \boxed{\mathbb{R}^2}$. Take $b < \min(a, c)$.

h) $R_3 \circ R_3 = \{(a, c) \mid \exists b\, (a < b < c)\} = \{(a, c) \mid a < c\} = \boxed{R_3}$. If $a < c$, take $b = (a+c)/2$.

Summary: $R_1 \circ R_1 = R_1 \circ R_2 = R_1 \circ R_5 = R_1$, $R_3 \circ R_3 = R_3$, and the other four composites equal $\mathbb{R}^2$.
