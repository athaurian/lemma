---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q063"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.2 Exercises (Set Operations)"
paper_slug: "rosen-dm-8e-s2.2"
question_number: 12
question_label: "12"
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

12. Prove the first absorption law from Table 1 by showing that if $A$ and $B$ are sets, then $A \cup (A \cap B) = A$.

## Hint

Show both inclusions: $A \subseteq A \cup (A \cap B)$ is automatic, and every element of $A \cap B$ lies in $A$.

## Solution

Let $x$ be arbitrary.

($\subseteq$) If $x \in A \cup (A \cap B)$, then $x \in A$, or $x \in A \cap B$ which implies $x \in A$. Either way $x \in A$.

($\supseteq$) If $x \in A$, then certainly $x \in A \cup (A \cap B)$.

Hence $A \cup (A \cap B) = A$. Equivalently, in one chain: $x \in A \cup (A \cap B) \iff x \in A \text{ or } (x \in A \text{ and } x \in B) \iff x \in A$.
