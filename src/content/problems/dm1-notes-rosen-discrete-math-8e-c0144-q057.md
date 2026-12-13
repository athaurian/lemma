---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q057"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 6
question_label: "6"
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

6. Assume that $A$ is a subset of some underlying universal set $U$. Prove the identity laws in Table 1 by showing that

a) $A \cup \emptyset = A$. $\quad$ b) $A \cap U = A$.

## Hint

Show both sets have the same elements. Use that $x \in \emptyset$ is always false and $x \in U$ is always true for $x \in U$.

## Solution

a) For every $x$: $x \in A \cup \emptyset \iff x \in A \text{ or } x \in \emptyset \iff x \in A$, since no $x$ lies in $\emptyset$. Hence $A \cup \emptyset = A$.

b) For every $x \in U$: $x \in A \cap U \iff x \in A \text{ and } x \in U \iff x \in A$, since every element of $A$ lies in the universe $U$ (the second condition is automatic). Hence $A \cap U = A$.
