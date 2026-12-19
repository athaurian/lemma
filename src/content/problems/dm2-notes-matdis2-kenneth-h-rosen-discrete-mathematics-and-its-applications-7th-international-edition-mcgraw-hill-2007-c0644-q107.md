---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q107"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 107
question_label: "Supp. #40"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

40. Show that if $x$ and $y$ are elements of a lattice $L$, then $x \vee y = y$ if and only if $x \wedge y = x$.

## Hint

Both equations say the same thing about the order: $x \preceq y$.

## Solution

If $x \vee y = y$, then $x \preceq x \vee y = y$, so $y$ is an upper bound of $x$ and $x \wedge y = \operatorname{glb}(x, y) = x$.

Conversely, if $x \wedge y = x$, then $x = x \wedge y \preceq y$, so $x \vee y = \operatorname{lub}(x, y) = y$.
