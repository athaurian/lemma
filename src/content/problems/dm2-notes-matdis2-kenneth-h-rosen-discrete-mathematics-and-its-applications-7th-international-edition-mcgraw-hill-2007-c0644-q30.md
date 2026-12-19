---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q30"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 30
question_label: "9.6 #30"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

30. What is the covering relation of the partial ordering for the poset of security classes defined in Example 25?

## Hint

In Example 25 the ordering is $(A_1, C_1) \preceq (A_2, C_2)$ if and only if $A_1 \le A_2$ and $C_1 \subseteq C_2$. To be covered, the pair may increase only one coordinate, and only by the smallest possible step.

## Solution

$(A, C)$ is covered by $(A', C')$ exactly in these cases:

- $A' = A$ and $C' = C \cup \{x\}$ for one compartment $x \notin C$.
- $A' = A + 1$ and $C' = C$.

Indeed, if $A' > A + 1$ then $(A + 1, C)$ lies strictly between, and if $A' > A$ and $C' \supset C$ then $(A, C')$ lies strictly between. The two listed cases admit nothing in between, so they form the covering relation.
