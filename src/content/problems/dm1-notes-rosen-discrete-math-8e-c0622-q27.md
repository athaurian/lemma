---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q27"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 27
question_label: "27"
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

27. Let $R$ be the relation $R = \{(a, b) \mid a \text{ divides } b\}$ on the set of positive integers. Find

    a) $R^{-1}$. b) $\overline{R}$.

## Hint

$R^{-1}$ reverses the divisibility: $b$ is a multiple of $a$ becomes $a$ is a multiple of $b$. The complement is non-divisibility.

## Solution

a) $R^{-1} = \{(b, a) \mid a \mid b\} = \{(a, b) \mid b \mid a\} = \boxed{\{(a, b) \mid a \text{ is a multiple of } b\}}$.

b) $\overline{R} = \{(a, b) \mid a \nmid b\} = \boxed{\{(a, b) \mid a \text{ does not divide } b\}}$.

For example, $(2, 6) \in R$ so $(6, 2) \in R^{-1}$, while $(2, 5) \in \overline{R}$.
