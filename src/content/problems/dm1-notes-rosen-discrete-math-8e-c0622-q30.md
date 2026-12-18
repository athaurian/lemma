---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q30"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 30
question_label: "30"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "sets"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0622-q30.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 632)"
has_diagram: false
has_illegible: false
---

## Problem

30. Let $R_1 = \{(1, 2), (2, 3), (3, 4)\}$ and $R_2 = \{(1, 1), (1, 2), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3), (3, 4)\}$ be relations from $\{1, 2, 3\}$ to $\{1, 2, 3, 4\}$. Find

    a) $R_1 \cup R_2$. b) $R_1 \cap R_2$.

    c) $R_1 - R_2$. d) $R_2 - R_1$.

## Hint

$R_1 \subseteq R_2$, since each of $(1, 2), (2, 3), (3, 4)$ appears in the list of $R_2$.

## Solution

Every element of $R_1$ belongs to $R_2$, so $R_1 \subseteq R_2$.

a) $R_1 \cup R_2 = R_2 = \boxed{\{(1, 1), (1, 2), (2, 1), (2, 2), (2, 3), (3, 1), (3, 2), (3, 3), (3, 4)\}}$.

b) $R_1 \cap R_2 = R_1 = \boxed{\{(1, 2), (2, 3), (3, 4)\}}$.

c) $R_1 - R_2 = \boxed{\emptyset}$.

d) $R_2 - R_1 = \boxed{\{(1, 1), (2, 1), (2, 2), (3, 1), (3, 2), (3, 3)\}}$.
