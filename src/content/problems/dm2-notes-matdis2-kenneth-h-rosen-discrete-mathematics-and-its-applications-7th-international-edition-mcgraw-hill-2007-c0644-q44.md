---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q44"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 44
question_label: "9.6 #44"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q44.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

44. Determine whether these posets are lattices.

a) $(\{1, 3, 6, 9, 12\}, \mid)$

b) $(\{1, 5, 25, 125\}, \mid)$

c) $(\mathbf{Z}, \ge)$

d) $(\mathcal{P}(S), \supseteq)$, where $\mathcal{P}(S)$ is the power set of a set $S$

## Hint

For a lattice, every two elements need a common upper bound that is itself below all other common upper bounds, and the same for lower bounds. In a total order this is automatic, and in a power set the union and intersection play the role of the two bounds.

## Solution

a) Not a lattice. The elements $6$ and $9$ have no common multiple in $\{1, 3, 6, 9, 12\}$, so they have no upper bound at all.

b) It is a lattice. This set is a chain $1 \mid 5 \mid 25 \mid 125$, so the larger element is the least upper bound and the smaller is the greatest lower bound of any pair.

c) It is a lattice. In a total order the larger element is the least upper bound and the smaller is the greatest lower bound of any pair, here with $\ge$ as the order.

d) It is a lattice. For $A, B \subseteq S$, the least upper bound is $A \cap B$ and the greatest lower bound is $A \cup B$, since $\supseteq$ reverses the inclusion order.
