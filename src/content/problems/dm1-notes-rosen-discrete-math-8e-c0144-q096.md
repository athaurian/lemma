---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q096"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

45. What can you say about the sets $A$ and $B$ if $A \oplus B = A$?

## Hint

Use $A \oplus B = (A - B) \cup (B - A)$. Every element of $B - A$ would have to belong to $A$, which is impossible. Then examine what is left.

## Solution

We can conclude that $\boxed{B = \emptyset}$.

Proof: $A \oplus B = (A - B) \cup (B - A) = A$. Since $B - A$ is disjoint from $A$ and $B - A \subseteq A \oplus B = A$, we get $B - A = \emptyset$, i.e. $B \subseteq A$. Then $A \oplus B = A - B$ (as $B - A = \emptyset$), and $A - B = A$ forces $A \cap B = \emptyset$ (Exercise 31c). Together with $B \subseteq A$, this gives $B \subseteq A \cap B = \emptyset$, so $B = \emptyset$.

Direct argument: if $b \in B$ existed, then either $b \in A$ (so $b \notin A \oplus B$, contradicting $A \oplus B = A \ni b$) or $b \notin A$ (so $b \in A \oplus B$ but $b \notin A$, again a contradiction).
