---
id: "dm1-notes-rosen-discrete-math-8e-c0144-q044"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 2.1 Exercises (Sets)"
paper_slug: "rosen-dm-8e-s2.1"
question_number: 44
question_label: "44"
points: null
language: "en"
topics:
  - "sets"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 156)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

44. Prove or disprove that if $A$, $B$, and $C$ are nonempty sets and $A \times B = A \times C$, then $B = C$.

## Hint

Use an element $a \in A$ (possible because $A$ is nonempty) to extract a pair in $A \times B$ and match it with $A \times C$.

## Solution

The statement is true. Suppose $A$, $B$, $C$ are nonempty and $A \times B = A \times C$. Let $b \in B$ and choose $a \in A$. Then $(a, b) \in A \times B = A \times C$, so $b \in C$. Hence $B \subseteq C$. Symmetrically, $C \subseteq B$. Therefore $B = C$. (Nonemptiness of $A$ is essential: $\emptyset \times \{0\} = \emptyset \times \{1\}$ but $\{0\} \ne \{1\}$.)
