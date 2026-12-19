---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q71"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 71
question_label: "Exercise 12"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
references:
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

12. What do you obtain when you apply the selection operator $\sigma_C$, where $C$ is the condition $(\text{Project} = 2) \wedge (\text{Quantity} \ge 50)$, to the database in Table 10?

## Hint

Keep the rows of Table 10 that satisfy both Project = 2 and Quantity at least 50.

## Solution

The rows of Table 10 with Project = 2 are $(3477, 2, 25, 2)$ and $(9191, 2, 80, 4)$. Of these, only $(9191, 2, 80, 4)$ has Quantity at least 50, since $80 \ge 50$ but $25 < 50$. Hence the result is the single 4-tuple
$$(9191, 2, 80, 4).$$
