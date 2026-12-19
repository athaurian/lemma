---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q97"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 97
question_label: "Supp. #30"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q97.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 658 / book p. 637)"
references:
  - kind: problem
    label: "Exercise 32"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q32"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

30. Find an antichain with the greatest number of elements in the poset with the Hasse diagram of Exercise 32 in Section 9.6.

## Hint

The size of the largest antichain is the width of the poset. It cannot exceed the number of chains in any chain decomposition of the poset, and a decomposition into three chains shows the width is at most 3.

## Solution

The set $\{a, b, c\}$ is an antichain with 3 elements. The poset can be covered by the three chains

$$a \prec d \prec i \prec j \prec l, \qquad b \prec e \prec h \prec k \prec m, \qquad c \prec f \prec g,$$

and an antichain meets each chain in at most one element, so no antichain has more than 3 elements. Hence $\{a, b, c\}$ has the greatest possible number of elements (the width is 3).

## Answer

$\{a, b, c\}$ (also $\{d, e, f\}$ and $\{i, h, f\}$, among others)
