---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q79"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 79
question_label: "Supp. #12"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

12. Is the primary key in an $n$-ary relation also a primary key in a larger relation obtained by taking the join of this relation with a second relation?

## Hint

A join can pair one tuple with several tuples of the second relation. Build a small example where two joined tuples agree on the original key.

## Solution

No. For example, let $R = \{(1, x)\}$ with primary key the first field $A$, and let $S = \{(x, 10), (x, 20)\}$. The join of $R$ and $S$ on the common field is $\{(1, x, 10), (1, x, 20)\}$. The two tuples agree on $A = 1$ but are different, so $A$ is not a primary key of the join.
