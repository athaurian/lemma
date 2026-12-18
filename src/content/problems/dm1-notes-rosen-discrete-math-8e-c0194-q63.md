---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q63"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 63
question_label: "2.5 #15"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Show that if $A$ and $B$ are sets, $A$ is uncountable, and $A \subseteq B$, then $B$ is uncountable.

## Hint

Prove the contrapositive: if $B$ is countable, then every subset of $B$, in particular $A$, is countable.

## Solution

Suppose, for contradiction, that $B$ is countable. Then there is a one-to-one function $g: B \to \mathbb{Z}^+$ (Exercise 13). Its restriction $g|_A: A \to \mathbb{Z}^+$ is one-to-one because $A \subseteq B$, so $A$ is countable by Exercise 13. This contradicts the assumption that $A$ is uncountable. Therefore $B$ is uncountable.
