---
id: "dm1-notes-rosen-discrete-math-8e-c0622-q28"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 9.1 Exercises"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0622"
question_number: 28
question_label: "28"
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

28. Let $R$ be the relation on the set of all states in the United States consisting of pairs $(a, b)$ where state $a$ borders state $b$. Find

    a) $R^{-1}$. b) $\overline{R}$.

## Hint

Bordering is mutual, so the inverse relation is the relation itself. The complement includes every pair of states that do not share a border, diagonal pairs included.

## Solution

a) $R^{-1} = \boxed{R}$. If state $a$ borders state $b$, then $b$ borders $a$, so $(a, b) \in R$ exactly when $(b, a) \in R$.

b) $\overline{R} = \boxed{\{(a, b) \mid a \text{ and } b \text{ do not border each other}\}}$. In particular $(a, a) \in \overline{R}$ for every state $a$, since no state borders itself. Two distinct states are in $\overline{R}$ when they are not neighbors, for example (Alaska, Florida).
