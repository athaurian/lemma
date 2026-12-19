---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q93"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 93
question_label: "Supp. #26"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

26. Let $\mathbf{P}(S)$ be the set of all partitions of the set $S$. Define the relation $\preceq$ on $\mathbf{P}(S)$ by $P_1 \preceq P_2$ if $P_1$ is a refinement of $P_2$ (see Exercise 49 of Section 9.5). Show that $(\mathbf{P}(S), \preceq)$ is a poset.

## Hint

Refinement means every block of $P_1$ is contained in a block of $P_2$. Inclusion of blocks is reflexive and transitive, and two partitions that refine each other must have the same blocks.

## Solution

Reflexive: every partition refines itself, since each block is contained in itself.

Antisymmetric: if $P_1 \preceq P_2$ and $P_2 \preceq P_1$, every block of $P_1$ lies in a block of $P_2$ and conversely. For a block $A \in P_1$, the block $B \in P_2$ with $A \subseteq B$ satisfies $B \subseteq A'$ for some $A' \in P_1$. Since blocks of $P_1$ are disjoint and $A$ meets $A'$, we get $A = A'$ and hence $A = B$. So every block of $P_1$ is a block of $P_2$, and $P_1 = P_2$.

Transitive: if every block of $P_1$ lies in a block of $P_2$ and every block of $P_2$ lies in a block of $P_3$, then every block of $P_1$ lies in a block of $P_3$.

Hence $(\mathbf{P}(S), \preceq)$ is a poset.
