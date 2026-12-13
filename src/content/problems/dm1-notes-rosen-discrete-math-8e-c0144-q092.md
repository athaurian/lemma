---
id: dm1-notes-rosen-discrete-math-8e-c0144-q092
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 41
question_label: '41'
points: null
language: en
topics:
- sets
difficulty: 1
question_format: open
verification: self-derived
source_files:
- /home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 168)
rubric_files: []
has_diagram: false
has_illegible: false
duplicate_of: dm1-notes-rosen-discrete-math-8e-c0194-q105
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0194-q105
- dm1-notes-rosen-discrete-math-8e-c0144-q093
---

## Problem

41. Show that $A \oplus B = (A \cup B) - (A \cap B)$.

## Hint

The symmetric difference contains the elements in exactly one of $A$, $B$. An element of $(A \cup B) - (A \cap B)$ is in at least one of the sets but not in both.

## Solution

For every $x$:
$x \in (A \cup B) - (A \cap B) \iff (x \in A \text{ or } x \in B) \text{ and } \text{not}(x \in A \text{ and } x \in B)$,
which is exactly "in exactly one of $A$, $B$", the definition of $x \in A \oplus B$. Hence the sets are equal.
