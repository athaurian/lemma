---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q26"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 26
question_label: "Exercise 26"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q26.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find a recurrence relation for the number of ways to completely cover a $2 \times n$ checkerboard with $1 \times 2$ dominoes. [Hint: Consider separately the coverings where the position in the top right corner of the checkerboard is covered by a domino positioned horizontally and where it is covered by a domino positioned vertically.]

b) What are the initial conditions for the recurrence relation in part (a)?

c) How many ways are there to completely cover a $2 \times 17$ checkerboard with $1 \times 2$ dominoes?

## Hint

Look at how the top right square is covered.

## Solution

a) Let $a_n$ be the number of tilings of a $2 \times n$ board by $1 \times 2$ dominoes.

- If the top right square is covered by a vertical domino, the rest is a tiling of a $2 \times (n-1)$ board: $a_{n-1}$ tilings.
- If the top right square is covered by a horizontal domino, the square below it must also be covered horizontally, leaving a $2 \times (n-2)$ board: $a_{n-2}$ tilings.

Hence $a_n = a_{n-1} + a_{n-2}$ for $n \ge 3$.

b) $a_1 = 1$ and $a_2 = 2$.

c) The sequence begins 1, 2, 3, 5, 8, ..., and $a_{17} = 2584$.
