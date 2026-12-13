---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q064"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 13
question_label: "13"
points: null
language: "en"
topics:
  - "sets"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 167)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

13. Prove the second absorption law from Table 1 by showing that if $A$ and $B$ are sets, then $A \cap (A \cup B) = A$.

## Hint

One inclusion is automatic: $A \cap (A \cup B) \subseteq A$. For the other, take $x \in A$ and note it satisfies both conditions for belonging to the intersection.

## Solution

For every $x$:
$x \in A \cap (A \cup B) \iff x \in A \text{ and } (x \in A \text{ or } x \in B) \iff x \in A$.
(The last equivalence holds because if $x \in A$ the compound condition is satisfied, and conversely the compound condition forces $x \in A$.) Hence $A \cap (A \cup B) = A$.
