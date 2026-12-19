---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q62"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 62
question_label: "9.6 #62"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q62.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 653 / book p. 632)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

62. Find a compatible total order for the divisibility relation on the set $\{1, 2, 3, 6, 8, 12, 24, 36\}$.

## Hint

List the elements so that every divisor comes before its multiples. Any interleaving that respects divisibility works.

## Solution

One compatible total order is

$$1 \prec 2 \prec 3 \prec 6 \prec 8 \prec 12 \prec 24 \prec 36.$$

Every pair $a \mid b$ of the set appears with $a$ before $b$: $8 \prec 24$, $12 \prec 24$, $12 \prec 36$, and so on. Other compatible orders exist, for example $1, 2, 3, 6, 12, 8, 24, 36$.

## Answer

$1, 2, 3, 6, 8, 12, 24, 36$
