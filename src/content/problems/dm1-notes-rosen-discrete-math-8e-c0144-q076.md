---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q076"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 25
question_label: "25"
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

25. Prove the first distributive law from Table 1 by showing that if $A$, $B$, and $C$ are sets, then $A \cup (B \cap C) = (A \cup B) \cap (A \cup C)$.

## Hint

Expand membership on both sides and use distributivity of "or" over "and": $p \vee (q \wedge r) \equiv (p \vee q) \wedge (p \vee r)$.

## Solution

For every $x$:
$x \in A \cup (B \cap C) \iff x \in A \text{ or } (x \in B \text{ and } x \in C) \iff (x \in A \text{ or } x \in B) \text{ and } (x \in A \text{ or } x \in C) \iff x \in (A \cup B) \cap (A \cup C)$,
using distributivity of "or" over "and". Hence the sets are equal.
