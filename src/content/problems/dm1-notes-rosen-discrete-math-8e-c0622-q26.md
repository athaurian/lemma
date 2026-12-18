---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q26"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be a relation from a set $A$ to a set $B$. The inverse relation from $B$ to $A$, denoted by $R^{-1}$, is the set of ordered pairs $\{(b, a) \mid (a, b) \in R\}$. The complementary relation $\overline{R}$ is the set of ordered pairs $\{(a, b) \mid (a, b) \notin R\}$.

26. Let $R$ be the relation $R = \{(a, b) \mid a < b\}$ on the set of integers. Find

    a) $R^{-1}$. b) $\overline{R}$.

## Hint

Swap the coordinates for the inverse, and negate the defining predicate for the complement.

## Solution

a) $R^{-1} = \{(b, a) \mid a < b\} = \{(a, b) \mid b < a\} = \boxed{\{(a, b) \mid a > b\}}$, the greater than relation.

b) $\overline{R} = \{(a, b) \mid \neg(a < b)\} = \boxed{\{(a, b) \mid a \geq b\}}$, the greater than or equal to relation.
