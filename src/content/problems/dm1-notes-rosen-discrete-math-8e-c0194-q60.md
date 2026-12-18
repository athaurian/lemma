---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q60"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 60
question_label: "2.5 #12"
points: null
language: "en"
topics:
  - "sets"
  - "functions-and-sequences"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 209)"
has_diagram: false
---

## Problem

Show that if $A$ and $B$ are sets and $A \subset B$ then $|A| \le |B|$.

## Hint

Use the inclusion map and the definition $|A| \le |B|$ (there is a one-to-one function from $A$ to $B$).

## Solution

Define $i: A \to B$ by $i(a) = a$. This is well defined because $A \subseteq B$. It is one-to-one: if $i(a_1) = i(a_2)$ then $a_1 = a_2$. By Definition 2 of Section 2.5, the existence of a one-to-one function from $A$ to $B$ means $|A| \le |B|$.
