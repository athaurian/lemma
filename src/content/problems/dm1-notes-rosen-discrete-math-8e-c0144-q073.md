---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q073"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 22
question_label: "22"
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

22. Show that if $A$ and $B$ are sets with $A \subseteq B$, then

a) $A \cup B = B$. $\quad$ b) $A \cap B = A$.

## Hint

Show both inclusions. When $A \subseteq B$: for (a) $B \subseteq A \cup B$ is automatic and any element of $A \cup B$ lies in $B$; for (b) similarly.

## Solution

Assume $A \subseteq B$.

a) $A \cup B \subseteq B$: if $x \in A \cup B$ then either $x \in B$, or $x \in A$, in which case $x \in B$ because $A \subseteq B$. And $B \subseteq A \cup B$ always. Hence $A \cup B = B$.

b) $A \cap B \subseteq A$ always. Conversely, if $x \in A$ then $x \in B$ (as $A \subseteq B$), so $x \in A \cap B$. Hence $A \cap B = A$.
