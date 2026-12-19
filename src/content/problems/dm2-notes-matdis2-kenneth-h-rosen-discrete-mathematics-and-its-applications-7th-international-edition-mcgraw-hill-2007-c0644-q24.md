---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q24"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 24
question_label: "9.6 #24"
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

24. Draw the Hasse diagram for inclusion on the set $\mathcal{P}(S)$, where $S = \{a, b, c, d\}$.

## Hint

For inclusion, $A$ is covered by $B$ exactly when $B = A \cup \{x\}$ for one element $x \notin A$. So $\mathcal{P}(S)$ is graded by cardinality, with each subset of size $k$ joined to its supersets of size $k + 1$.

## Solution

The elements of $\mathcal{P}(S)$ are arranged in five levels by cardinality:

- Level 0: $\emptyset$
- Level 1: $\{a\}, \{b\}, \{c\}, \{d\}$
- Level 2: $\{a, b\}, \{a, c\}, \{a, d\}, \{b, c\}, \{b, d\}, \{c, d\}$
- Level 3: $\{a, b, c\}, \{a, b, d\}, \{a, c, d\}, \{b, c, d\}$
- Level 4: $\{a, b, c, d\}$

Every set of size $k$ is joined by an edge to each of the $4 - k$ sets of size $k + 1$ that contain it. For example $\emptyset$ is joined to the four singletons, and $\{a, b\}$ is joined to $\{a, b, c\}$ and $\{a, b, d\}$. This is the four-dimensional cube $Q_4$ drawn as a Hasse diagram.
