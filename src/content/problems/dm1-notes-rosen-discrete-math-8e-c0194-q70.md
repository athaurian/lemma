---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q70"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 70
question_label: "2.5 #22"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 210)"
has_diagram: false
---

## Problem

Suppose that $A$ is a countable set. Show that the set $B$ is also countable if there is an onto function $f$ from $A$ to $B$.

## Hint

Assign to each $b \in B$ the first element of a listing of $A$ that maps to $b$. This assignment is one-to-one into $\mathbb{Z}^+$.

## Solution

Since $A$ is countable, list its elements as $a_1, a_2, \dots$ (the list is finite if $A$ is finite).

For each $b \in B$ the set $\{i : f(a_i) = b\}$ is nonempty because $f$ is onto. Define $g(b)$ to be the least such $i$. This gives a function $g: B \to \mathbb{Z}^+$.

$g$ is one-to-one: if $g(b_1) = g(b_2) = i$, then $b_1 = f(a_i) = b_2$. Hence $|B| \le |\mathbb{Z}^+|$ and $B$ is countable by Exercise 13.
