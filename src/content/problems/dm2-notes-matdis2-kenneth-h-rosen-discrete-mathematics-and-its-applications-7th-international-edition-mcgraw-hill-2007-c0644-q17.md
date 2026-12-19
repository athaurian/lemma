---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q17"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 17
question_label: "9.6 #17"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "short-answer"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q17.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 651 / book p. 630)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

17. Find the lexicographic ordering of these $n$-tuples:

a) $(1, 1, 2)$, $(1, 2, 1)$

b) $(0, 1, 2, 3)$, $(0, 1, 3, 2)$

c) $(1, 0, 1, 0, 1)$, $(0, 1, 1, 1, 0)$

## Hint

Compare the tuples entry by entry and stop at the first position where they differ, since the smaller entry decides.

## Solution

a) $(1, 1, 2) \prec (1, 2, 1)$, since the second entry satisfies $1 < 2$.

b) $(0, 1, 2, 3) \prec (0, 1, 3, 2)$, since the third entry satisfies $2 < 3$.

c) $(0, 1, 1, 1, 0) \prec (1, 0, 1, 0, 1)$, since the first entry satisfies $0 < 1$.
