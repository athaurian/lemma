---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q40"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 40
question_label: "9.6 #40"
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

40. a) Show that there is exactly one greatest element of a poset, if such an element exists.

b) Show that there is exactly one least element of a poset, if such an element exists.

## Hint

If two elements are both greatest, each must be below the other. Antisymmetry then collapses them into one.

## Solution

a) Suppose $g$ and $g'$ are both greatest elements of the poset $(S, \preceq)$. Since $g$ is greatest, $g' \preceq g$. Since $g'$ is greatest, $g \preceq g'$. Antisymmetry gives $g = g'$.

b) Suppose $l$ and $l'$ are both least elements. Since $l$ is least, $l \preceq l'$. Since $l'$ is least, $l' \preceq l$. Antisymmetry gives $l = l'$.
