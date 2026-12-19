---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q36"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 57
question_label: "57"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
references:
  - kind: problem
    label: "Figure 1 (Exercise 26)"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q05"
has_diagram: false
has_illegible: false
---

## Problem

Use Theorem 2 to find the length of the shortest path between $a$ and $f$ in the graph in Figure 1.

## Hint

Look for the smallest $n$ with $(A^n)_{af} > 0$.

## Solution

In the graph of Figure 1 (shown with Exercise 26), $a$ and $f$ are not adjacent, so $(A)_{af} = 0$. But $a$ and $f$ have the common neighbour $e$ (and also $b$), so $(A^2)_{af} \ge 1$, for example the path $a, e, f$. Hence the shortest path has length $\boxed{2}$.
