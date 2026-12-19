---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q50"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 50
question_label: "9.6 #50"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

50. Show that every totally ordered set is a lattice.

## Hint

In a total order any two elements are comparable, so one of them is the larger and one is the smaller. Try them as the two bounds.

## Solution

Let $(S, \preceq)$ be a totally ordered set and take $x, y \in S$. Since $x$ and $y$ are comparable, either $x \preceq y$ or $y \preceq x$.

If $x \preceq y$, then $y$ is an upper bound of $\{x,y\}$ and every upper bound $z$ satisfies $y \preceq z$, so $y$ is the least upper bound. Likewise $x$ is the greatest lower bound. The case $y \preceq x$ is symmetric.

Hence every pair has a least upper bound and a greatest lower bound, and $S$ is a lattice.
