---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q082"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 31
question_label: "31"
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

31. What can you say about the sets $A$ and $B$ if we know that

a) $A \cup B = A$? $\quad$ b) $A \cap B = A$? $\quad$ c) $A - B = A$? $\quad$ d) $A \cap B = B \cap A$? $\quad$ e) $A - B = B - A$?

## Hint

Each equation constrains $A$ and $B$. For (c) note that $A - B = A$ says removing $B$ from $A$ changes nothing. For (d) remember the commutative law always holds. For (e) observe that an element of $A - B$ cannot also be in $B - A$.

## Solution

a) $A \cup B = A$ means $\boxed{B \subseteq A}$ (every element of $B$ is already in $A$).

b) $A \cap B = A$ means $\boxed{A \subseteq B}$.

c) $A - B = A$ means no element of $A$ lies in $B$, i.e. $\boxed{A \cap B = \emptyset}$: $A$ and $B$ are disjoint.

d) $A \cap B = B \cap A$ is always true, so it tells us nothing new about $A$ and $B$.

e) $A - B = B - A$ forces both sides to be empty: if $x \in A - B$ then $x \in A$ and $x \notin B$, but $x \in B - A$ would require $x \in B$, a contradiction. So $A - B = \emptyset$ and $B - A = \emptyset$, i.e. $A \subseteq B$ and $B \subseteq A$, hence $\boxed{A = B}$.
