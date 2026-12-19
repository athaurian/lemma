---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q69"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 69
question_label: "Exercise 10"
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
    label: "Table 7"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 609
    excerpt: >-
      TABLE 7 Teaching_schedule. Columns Professor, Department, Course_number, Room, Time. Rows: (Cruz, Zoology,
      335, A100, 9:00 a.m.), (Cruz, Zoology, 412, A100, 8:00 a.m.), (Farber, Psychology, 501, A100, 3:00 p.m.),
      (Farber, Psychology, 617, A110, 11:00 a.m.), (Grammer, Physics, 544, B505, 4:00 p.m.), (Rosen, Computer
      Science, 518, N521, 2:00 p.m.), (Rosen, Mathematics, 575, N502, 3:00 p.m.).
has_diagram: false
has_illegible: false
---

## Problem

10. What do you obtain when you apply the selection operator $\sigma_C$, where $C$ is the condition $\text{Room} = \text{A100}$, to the database in Table 7?

## Hint

Keep exactly the rows of Table 7 whose Room entry is A100.

## Solution

The rows of Table 7 with Room = A100 are
$$
\begin{aligned}
(\text{Cruz}, \text{Zoology}, 335, \text{A100}, \text{9:00 a.m.}),\\
(\text{Cruz}, \text{Zoology}, 412, \text{A100}, \text{8:00 a.m.}),\\
(\text{Farber}, \text{Psychology}, 501, \text{A100}, \text{3:00 p.m.}).
\end{aligned}
$$
The other four rows have Room B505, N521, A110, or N502, so they are discarded.
