---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q085"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 34
question_label: "34"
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

34. Let $A$, $B$, and $C$ be sets. Use the identity $A - B = A \cap \overline{B}$, which holds for any sets $A$ and $B$, and the identities from Table 1 to show that $(A - B) \cap (B - C) \cap (A - C) = \emptyset$.

## Hint

Rewrite every difference as an intersection with a complement, then group the terms: $B$ and $\overline{B}$ will appear together.

## Solution

Using $X - Y = X \cap \overline{Y}$:
$(A - B) \cap (B - C) \cap (A - C) = (A \cap \overline{B}) \cap (B \cap \overline{C}) \cap (A \cap \overline{C})$.
Regrouping (associativity and commutativity): $= (A \cap A) \cap (B \cap \overline{B}) \cap (\overline{C} \cap \overline{C}) = A \cap \emptyset \cap \overline{C} = \emptyset$,
since $B \cap \overline{B} = \emptyset$.
