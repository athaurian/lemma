---
id: dm1-notes-rosen-discrete-math-8e-c0144-q093
course: dm1
academic_year: Unknown
term: Unknown
assessment_type: worksheet
assessment_title: Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)
paper_slug: rosen-dm-8e-s2.2
question_number: 42
question_label: '42'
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
- dm1-notes-rosen-discrete-math-8e-c0144-q092
---

## Problem

42. Show that $A \oplus B = (A - B) \cup (B - A)$.

## Hint

$A - B$ contains the elements of $A$ that are not in $B$, and $B - A$ the elements of $B$ that are not in $A$.

## Solution

For every $x$: $x \in (A - B) \cup (B - A)$ iff $x$ belongs to $A$ only or to $B$ only, i.e. iff $x$ is in exactly one of $A$, $B$, which is the definition of $x \in A \oplus B$. Hence the sets are equal.
