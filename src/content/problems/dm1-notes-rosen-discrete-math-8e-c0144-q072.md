---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q072"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 21
question_label: "21"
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

21. Show that if $A$ and $B$ are sets, then

a) $A - B = A \cap \overline{B}$.

b) $(A \cap B) \cup (A \cap \overline{B}) = A$.

## Hint

Use the definition of difference, $x \in A - B \iff x \in A \text{ and } x \notin B$, and the definition of complement. For (b), factor out $A$.

## Solution

a) For every $x$: $x \in A - B \iff x \in A \text{ and } x \notin B \iff x \in A \text{ and } x \in \overline{B} \iff x \in A \cap \overline{B}$.

b) $(A \cap B) \cup (A \cap \overline{B}) = A \cap (B \cup \overline{B})$ by distributivity; now $B \cup \overline{B} = U$, so the set equals $A \cap U = A$.

Element-wise: $x$ is in the union iff $x \in A$ and ($x \in B$ or $x \notin B$), and the second clause is always true, iff $x \in A$.
