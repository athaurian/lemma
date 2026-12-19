---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q61"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 61
question_label: "9.6 #61"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q61.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
references:
  - kind: problem
    label: "Exercise 32"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q32"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

61. Find a compatible total order for the poset with the Hasse diagram shown in Exercise 32.

## Hint

A compatible total order lists every element once and puts each element after all elements below it. Repeatedly choose a minimal element of what remains.

## Solution

One compatible total order is

$$a \prec b \prec c \prec d \prec e \prec i \prec h \prec f \prec g \prec j \prec k \prec l \prec m.$$

It is compatible: every covering pair of the Hasse diagram appears in it with the lower element first, and a total order containing all covering pairs contains the whole partial order by transitivity. For example $d \prec i \prec j \prec l$ and $h \prec k \prec m$ respect the diagram, and the incomparable elements $i, h$ and $f, g, j$ are placed in an arbitrary but consistent way.

## Answer

$a, b, c, d, e, i, h, f, g, j, k, l, m$
