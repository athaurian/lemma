---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q058"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 7
question_label: "7"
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

7. Assume that $A$ is a subset of some underlying universal set $U$. Prove the domination laws in Table 1 by showing that

a) $A \cup U = U$. $\quad$ b) $A \cap \emptyset = \emptyset$.

## Hint

For (a) use that $A \cup U \subseteq U$ because every element already lies in $U$. For (b) nothing can belong to both $A$ and $\emptyset$.

## Solution

a) Every element of $A \cup U$ lies in $U$ (both $A$ and $U$ are subsets of $U$), and $U \subseteq A \cup U$ trivially. Hence $A \cup U = U$.

b) If $x \in A \cap \emptyset$, then $x \in \emptyset$, impossible. Hence $A \cap \emptyset$ has no elements, i.e. $A \cap \emptyset = \emptyset$.
