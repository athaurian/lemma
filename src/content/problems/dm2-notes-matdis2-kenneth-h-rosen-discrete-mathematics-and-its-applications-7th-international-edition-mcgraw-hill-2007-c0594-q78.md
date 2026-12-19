---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q78"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 78
question_label: "Exercise 19"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
references:
  - kind: section
    label: "Table 9"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 611
    excerpt: >-
      TABLE 9 Part_needs. Columns Supplier, Part_number, Project. Rows: (23, 1092, 1), (23, 1101, 3), (23, 9048, 4),
      (31, 4975, 3), (31, 3477, 2), (32, 6984, 4), (32, 9191, 2), (33, 1001, 1).
  - kind: section
    label: "Table 10"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 611
    excerpt: >-
      TABLE 10 Parts_inventory. Columns Part_number, Project, Quantity, Color_code. Rows: (1001, 1, 14, 8), (1092,
      1, 2, 2), (1101, 3, 1, 1), (3477, 2, 25, 2), (4975, 3, 6, 2), (6984, 4, 10, 1), (9048, 4, 12, 2), (9191, 2,
      80, 4).
has_diagram: false
has_illegible: false
---

## Problem

19. Construct the table obtained by applying the join operator $J_2$ to the relations in Tables 9 and 10.

## Hint

$J_2$ pairs each tuple of Table 9 with each tuple of Table 10 that agrees on the last two components of Table 9, namely Part_number and Project.

## Solution

A tuple $(s, pn, pr)$ of Table 9 is combined with a tuple $(pn', pr', q, cc)$ of Table 10 exactly when $pn = pn'$ and $pr = pr'$. Each row of Table 9 matches exactly one row of Table 10, and the joined relation has degree $3 + 4 - 2 = 5$, with components (Supplier, Part_number, Project, Quantity, Color_code):

| Supplier | Part_number | Project | Quantity | Color_code |
| -------- | ----------- | ------- | -------- | ---------- |
| 23       | 1092        | 1       | 2        | 2          |
| 23       | 1101        | 3       | 1        | 1          |
| 23       | 9048        | 4       | 12       | 2          |
| 31       | 4975        | 3       | 6        | 2          |
| 31       | 3477        | 2       | 25       | 2          |
| 32       | 6984        | 4       | 10       | 1          |
| 32       | 9191        | 2       | 80       | 4          |
| 33       | 1001        | 1       | 14       | 8          |
