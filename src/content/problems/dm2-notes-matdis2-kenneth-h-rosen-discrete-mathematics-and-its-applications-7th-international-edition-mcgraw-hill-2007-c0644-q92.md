---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q92"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 92
question_label: "Supp. #25"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

25. Let $\mathbf{R}(S)$ be the set of all relations on a set $S$. Define the relation $\preceq$ on $\mathbf{R}(S)$ by $R_1 \preceq R_2$ if $R_1 \subseteq R_2$, where $R_1$ and $R_2$ are relations on $S$. Show that $(\mathbf{R}(S), \preceq)$ is a poset.

## Hint

The relation is ordinary subset inclusion on a collection of subsets of $S \times S$, so the three axioms are the standard properties of $\subseteq$.

## Solution

Reflexive: $R \subseteq R$. Antisymmetric: if $R_1 \subseteq R_2$ and $R_2 \subseteq R_1$ then $R_1 = R_2$ by extensionality of sets. Transitive: if $R_1 \subseteq R_2 \subseteq R_3$ then $R_1 \subseteq R_3$.

Hence $(\mathbf{R}(S), \preceq)$ is a poset.
