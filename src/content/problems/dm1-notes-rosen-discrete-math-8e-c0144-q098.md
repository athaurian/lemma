---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q098"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 47
question_label: "47"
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

47. Suppose that $A$, $B$, and $C$ are sets such that $A \oplus C = B \oplus C$. Must it be the case that $A = B$?

## Hint

Yes. Use the cancellation property from Exercise 44b: symmetric difference with $C$ can be undone by symmetric difference with $C$ again.

## Solution

Yes, $A = B$ follows. From $A \oplus C = B \oplus C$, take the symmetric difference with $C$ on both sides:
$(A \oplus C) \oplus C = (B \oplus C) \oplus C$.
Using associativity (Exercise 46) and $C \oplus C = \emptyset$:
$A \oplus (C \oplus C) = A \oplus \emptyset = A$, and similarly the right side equals $B$. Hence $A = B$.
