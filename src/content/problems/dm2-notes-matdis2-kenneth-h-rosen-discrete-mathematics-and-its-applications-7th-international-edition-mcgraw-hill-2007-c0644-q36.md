---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q36"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 36
question_label: "9.6 #36"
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

36. Give a poset that has

a) a minimal element but no maximal element.

b) a maximal element but no minimal element.

c) neither a maximal nor a minimal element.

## Hint

For (a) use an order that keeps going upward, such as the usual order on the positive integers. For (b) reverse the order or use the negative integers. For (c) use an order with no bottom and no top, such as the usual order on all integers.

## Solution

a) $(\mathbf{Z}^{+}, \le)$: the element 1 is minimal, and every integer has a larger one, so no element is maximal.

b) $(\mathbf{Z}^{-}, \le)$: the element $-1$ is maximal, and every negative integer has a smaller one, so no element is minimal. Equivalently, take $(\mathbf{Z}^{+}, \ge)$.

c) $(\mathbf{Z}, \le)$: every integer has both a smaller and a larger integer, so there is neither a minimal nor a maximal element.
