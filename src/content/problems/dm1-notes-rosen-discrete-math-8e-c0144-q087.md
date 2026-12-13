---
id: dm1-notes-rosen-discrete-math-8e-c0144-q087
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 36
question_label: '36'
points: null
language: en
topics:
- sets
difficulty: 2
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q088
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q088
---

## Problem

36. Prove or disprove that for all sets $A$, $B$, and $C$, we have

a) $A \times (B \cup C) = (A \times B) \cup (A \times C)$.

b) $A \times (B \cap C) = (A \times B) \cap (A \times C)$.

## Hint

Both statements are true. For each, show both inclusions by taking a pair $(x, y)$ and using the definitions of product, union, or intersection, plus the corresponding logical distributivity.

## Solution

a) $(x, y) \in A \times (B \cup C) \iff x \in A \text{ and } (y \in B \text{ or } y \in C) \iff (x \in A \text{ and } y \in B) \text{ or } (x \in A \text{ and } y \in C) \iff (x, y) \in (A \times B) \cup (A \times C)$. Hence equality.

b) $(x, y) \in A \times (B \cap C) \iff x \in A \text{ and } (y \in B \text{ and } y \in C) \iff (x \in A \text{ and } y \in B) \text{ and } (x \in A \text{ and } y \in C) \iff (x, y) \in (A \times B) \cap (A \times C)$. Hence equality.
