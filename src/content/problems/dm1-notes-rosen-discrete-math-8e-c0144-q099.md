---
id: dm1-notes-rosen-discrete-math-8e-c0144-q099
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 48
question_label: '48'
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
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0144-q100
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0144-q100
---

## Problem

48. If $A$, $B$, $C$, and $D$ are sets, does it follow that $(A \oplus B) \oplus (C \oplus D) = (A \oplus C) \oplus (B \oplus D)$?

## Hint

Both sides are just the symmetric difference of the four sets in different orders. Use associativity and commutativity of $\oplus$.

## Solution

Yes, it follows. Since $\oplus$ is associative (Exercise 46) and commutative (Exercise 44a), both sides equal $A \oplus B \oplus C \oplus D$: the left side groups $A, B$ and $C, D$, and the right side regroups the same four sets. Concretely, $x$ is in either side exactly when an odd number of $A, B, C, D$ contain $x$.
