---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q020"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 20
question_label: "20"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 155)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

20. Find two sets $A$ and $B$ such that $A \in B$ and $A \subseteq B$.

## Hint

Try the empty set for $A$: it is a subset of every set, so you only need $A$ to be an element of $B$ as well.

## Solution

Take $A = \boxed{\emptyset}$ and $B = \boxed{\{\emptyset\}}$. Then $A \in B$, since $\emptyset$ is the only element of $\{\emptyset\}$, and $A \subseteq B$, since the empty set is a subset of every set.

Another example: $A = \{1\}$ and $B = \{1, \{1\}\}$: then $A \in B$ and $A = \{1\} \subseteq B$.
