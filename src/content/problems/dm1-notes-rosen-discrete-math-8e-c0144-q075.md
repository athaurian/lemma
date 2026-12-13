---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q075"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 24
question_label: "24"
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

24. Prove the second associative law from Table 1 by showing that if $A$, $B$, and $C$ are sets, then $A \cap (B \cap C) = (A \cap B) \cap C$.

## Hint

Same as the previous exercise with "and" instead of "or".

## Solution

For every $x$:
$x \in A \cap (B \cap C) \iff x \in A \text{ and } (x \in B \text{ and } x \in C) \iff (x \in A \text{ and } x \in B) \text{ and } x \in C \iff x \in (A \cap B) \cap C$,
using the associativity of "and". Hence the sets are equal.
