---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q074"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 23
question_label: "23"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

23. Prove the first associative law from Table 1 by showing that if $A$, $B$, and $C$ are sets, then $A \cup (B \cup C) = (A \cup B) \cup C$.

## Hint

Reduce both sides to the statement "$x \in A$ or $x \in B$ or $x \in C$" and use associativity of "or".

## Solution

For every $x$:
$x \in A \cup (B \cup C) \iff x \in A \text{ or } (x \in B \text{ or } x \in C) \iff (x \in A \text{ or } x \in B) \text{ or } x \in C \iff x \in (A \cup B) \cup C$,
using the associativity of the logical connective "or". Hence the two sets are equal.
