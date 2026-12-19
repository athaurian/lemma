---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q51"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 51
question_label: "9.6 #51"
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

51. Show that every finite lattice has a least element and a greatest element.

## Hint

Take the least upper bound of all elements and the greatest lower bound of all elements. Both exist by Exercise 45.

## Solution

Let $L$ be a finite lattice. The whole set $L$ is a nonempty finite subset of $L$, so by Exercise 45 it has a least upper bound $g$ and a greatest lower bound $l$.

Every $x \in L$ satisfies $x \preceq g$, so $g$ is the greatest element. Every $x \in L$ satisfies $l \preceq x$, so $l$ is the least element.
