---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q71"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 71
question_label: "2.5 #23"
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

Show that if $A$ is an infinite set, then it contains a countably infinite subset.

## Hint

Choose distinct elements one at a time. An infinite set never runs out after finitely many removals.

## Solution

Construct a sequence recursively. Choose $a_1 \in A$. Having chosen distinct $a_1, \dots, a_n$, the set $A - \{a_1, \dots, a_n\}$ is nonempty, because otherwise $A$ would have exactly $n$ elements and would be finite. Choose $a_{n+1}$ from it.

The resulting set $\{a_1, a_2, \dots\}$ has distinct elements, so $n \mapsto a_n$ is a bijection from $\mathbb{Z}^+$ to it. Hence it is a countably infinite subset of $A$.
