---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q101"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 50
question_label: "50"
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

50. Show that if $A$ and $B$ are finite sets, then $A \cup B$ is a finite set.

## Hint

Split the union into the disjoint pieces $A$ and $B - A$. A subset of a finite set is finite, and the union of two disjoint finite sets is finite.

## Solution

$A \cup B = A \cup (B - A)$, and the two sets on the right are disjoint. $B - A \subseteq B$ is finite because $B$ is finite, and $A$ is finite. The union of two disjoint finite sets is finite: if $|A| = m$ and $|B - A| = k$, list the elements of $A$ and then those of $B - A$ to get a list of $m + k$ elements covering $A \cup B$. Hence $A \cup B$ is finite (indeed $|A \cup B| = |A| + |B| - |A \cap B|$).
