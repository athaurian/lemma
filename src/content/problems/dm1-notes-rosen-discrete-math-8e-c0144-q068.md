---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q068"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 17
question_label: "17"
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

17. Show that if $A$ and $B$ are sets in a universe $U$ then $A \subseteq B$ if and only if $\overline{A} \cup B = U$.

## Hint

($\Rightarrow$) Split on whether $x \in A$. ($\Leftarrow$) If $x \in A$ then $x \notin \overline{A}$, and $x$ must still be in the union.

## Solution

($\Rightarrow$) Suppose $A \subseteq B$. Let $x \in U$. If $x \in A$ then $x \in B$ (since $A \subseteq B$), so $x \in \overline{A} \cup B$. If $x \notin A$ then $x \in \overline{A} \subseteq \overline{A} \cup B$. So every element of $U$ lies in $\overline{A} \cup B$, and $\overline{A} \cup B \subseteq U$ is automatic: $\overline{A} \cup B = U$.

($\Leftarrow$) Suppose $\overline{A} \cup B = U$. Let $x \in A$. Then $x \notin \overline{A}$, and since $x \in U = \overline{A} \cup B$, we must have $x \in B$. Hence $A \subseteq B$.
