---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q42"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 42
question_label: "9.6 #42"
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

42. a) Show that the least upper bound of a set in a poset is unique if it exists.

b) Show that the greatest lower bound of a set in a poset is unique if it exists.

## Hint

Two least upper bounds are each upper bounds, so each is below the other. Antisymmetry finishes the argument.

## Solution

a) Let $x$ and $y$ be least upper bounds of a subset $A$ of a poset. Since $y$ is an upper bound of $A$ and $x$ is the least upper bound, $x \preceq y$. Symmetrically, $y \preceq x$. Antisymmetry gives $x = y$.

b) Let $x$ and $y$ be greatest lower bounds of $A$. Since $y$ is a lower bound of $A$ and $x$ is the greatest lower bound, $x \succeq y$, that is, $y \preceq x$. Symmetrically, $x \preceq y$. Antisymmetry gives $x = y$.
