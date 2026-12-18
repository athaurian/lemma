---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q65"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 65
question_label: "2.5 #17"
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

If $A$ is an uncountable set and $B$ is a countable set, must $A - B$ be uncountable?

## Hint

Write $A = (A - B) \cup (A \cap B)$ and use that the union of two countable sets is countable.

## Solution

Yes. Suppose $A - B$ were countable. The set $A \cap B$ is a subset of the countable set $B$, hence countable (Exercise 16). Then

$$
A = (A - B) \cup (A \cap B)
$$

would be the union of two countable sets, hence countable by Theorem 1 of Section 2.5. This contradicts the assumption that $A$ is uncountable. Therefore $A - B$ is uncountable.
