---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q56"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 56
question_label: "9.6 #56"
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

56. Show that a dense poset with at least two elements that are comparable is not well-founded.

## Hint

Take $x \prec y$ and insert elements between them repeatedly. Density lets you do this forever, producing an infinite descending sequence.

## Solution

Suppose $x \prec y$. By density there is $z_1$ with $x \prec z_1 \prec y$. Applying density to $x \prec z_1$ gives $z_2$ with $x \prec z_2 \prec z_1$, and repeating gives an infinite descending sequence

$$y \succ z_1 \succ z_2 \succ \cdots$$

Hence the poset is not well-founded.
