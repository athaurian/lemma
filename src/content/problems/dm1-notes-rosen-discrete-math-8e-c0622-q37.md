---
id: dm1-notes-rosen-discrete-math-8e-c0622-q37
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises
paper_slug: dm1-notes-rosen-discrete-math-8e-c0622
question_number: 37
question_label: '37'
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
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q36
- dm1-notes-rosen-discrete-math-8e-c0622-q35
---

## Problem

37. Find

    a) $R_2 \circ R_1$. b) $R_2 \circ R_2$.

    c) $R_3 \circ R_5$. d) $R_4 \circ R_1$.

    e) $R_5 \circ R_3$. f) $R_3 \circ R_6$.

    g) $R_4 \circ R_6$. h) $R_6 \circ R_6$.

(Here $R_1, \dots, R_6$ are the relations on $\mathbb{R}$ defined in Exercise 34.)

## Hint

The composite $R_i \circ R_j$ means $R_j$ first, then $R_i$. When the second relation is $R_5$ or $R_6$, the middle element can often be chosen equal to or different from a given value.

## Solution

a) $R_2 \circ R_1 = \{(a, c) \mid \exists b\, (a \geq b \text{ and } b > c)\} = \{(a, c) \mid a > c\} = \boxed{R_1}$. If $a > c$, take $b = (a+c)/2$.

b) $R_2 \circ R_2 = \{(a, c) \mid \exists b\, (a \geq b \geq c)\} = \{(a, c) \mid a \geq c\} = \boxed{R_2}$. If $a \geq c$, take $b = c$.

c) $R_3 \circ R_5 = \{(a, c) \mid \exists b\, (a < b \text{ and } b = c)\} = \{(a, c) \mid a < c\} = \boxed{R_3}$.

d) $R_4 \circ R_1 = \{(a, c) \mid \exists b\, (a \leq b \text{ and } b > c)\} = \boxed{\mathbb{R}^2}$. For any $a, c$, take $b > \max(a, c)$.

e) $R_5 \circ R_3 = \{(a, c) \mid \exists b\, (a = b \text{ and } b < c)\} = \{(a, c) \mid a < c\} = \boxed{R_3}$.

f) $R_3 \circ R_6 = \{(a, c) \mid \exists b\, (a < b \text{ and } b \neq c)\} = \boxed{\mathbb{R}^2}$. Choose $b > \max(a, c)$.

g) $R_4 \circ R_6 = \{(a, c) \mid \exists b\, (a \leq b \text{ and } b \neq c)\} = \boxed{\mathbb{R}^2}$. Choose $b \geq a$ with $b \neq c$.

h) $R_6 \circ R_6 = \{(a, c) \mid \exists b\, (a \neq b \text{ and } b \neq c)\} = \boxed{\mathbb{R}^2}$. If $a \neq c$ choose $b$ different from both, if $a = c$ choose $b \neq a$. The set $\mathbb{R}$ has more than two elements, so such a $b$ always exists.

Summary: $R_2 \circ R_1 = R_1$, $R_2 \circ R_2 = R_2$, $R_3 \circ R_5 = R_5 \circ R_3 = R_3$, and $R_4 \circ R_1$, $R_3 \circ R_6$, $R_4 \circ R_6$, $R_6 \circ R_6$ all equal $\mathbb{R}^2$.
