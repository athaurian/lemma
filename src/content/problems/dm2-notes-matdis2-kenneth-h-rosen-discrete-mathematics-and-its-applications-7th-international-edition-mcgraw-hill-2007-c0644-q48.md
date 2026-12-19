---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q48"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 48
question_label: "9.6 #48"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

48. Show that the set of security classes $S$ is a lattice, where $A$ is a positive integer representing an authority class and $C$ is a subset of a finite set of compartments, with $(A_1, C_1) \preceq (A_2, C_2)$ if and only if $A_1 \le A_2$ and $C_1 \subseteq C_2$. [Hint: First show that $(S, \preceq)$ is a poset and then show that the least upper bound and greatest lower bound of $(A_1, C_1)$ and $(A_2, C_2)$ are $(\max(A_1, A_2), C_1 \cup C_2)$ and $(\min(A_1, A_2), C_1 \cap C_2)$, respectively.]

## Hint

Both coordinates are compared with relations that are themselves partial orders, so the three axioms are checked coordinatewise. For the bounds, take the maximum or minimum of the authority levels together with the union or intersection of the categories.

## Solution

The relation $\preceq$ is a partial order. It is reflexive since $A \le A$ and $C \subseteq C$. It is antisymmetric: if $A_1 \le A_2 \le A_1$ then $A_1 = A_2$, and if $C_1 \subseteq C_2 \subseteq C_1$ then $C_1 = C_2$. It is transitive: $A_1 \le A_2 \le A_3$ and $C_1 \subseteq C_2 \subseteq C_3$ give $A_1 \le A_3$ and $C_1 \subseteq C_3$.

For $x = (A_1, C_1)$ and $y = (A_2, C_2)$, put $u = (\max(A_1, A_2), C_1 \cup C_2)$ and $l = (\min(A_1, A_2), C_1 \cap C_2)$.

The class $u$ is an upper bound of $x$ and $y$: $A_i \le \max(A_1, A_2)$ and $C_i \subseteq C_1 \cup C_2$. If $z = (A, C)$ is any upper bound, then $A_i \le A$ for both $i$, so $\max(A_1, A_2) \le A$, and $C_1 \cup C_2 \subseteq C$, so $u \preceq z$. Hence $u$ is the least upper bound.

The class $l$ is a lower bound: $\min(A_1, A_2) \le A_i$ and $C_1 \cap C_2 \subseteq C_i$. If $z = (A, C)$ is any lower bound, then $A \le \min(A_1, A_2)$ and $C \subseteq C_1 \cap C_2$, so $z \preceq l$. Hence $l$ is the greatest lower bound.

Therefore every pair has a least upper bound and a greatest lower bound, so $S$ is a lattice.
