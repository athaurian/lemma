---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q04"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 25
question_label: "25"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 19 (Section 10.4)"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 711
    excerpt: "Find the number of paths of length $n$ between two different vertices in $K_4$ if $n$ is a) 2. b) 3. c) 4. d) 5."
has_diagram: false
has_illegible: false
---

## Problem

Find the number of paths of length $n$ between any two nonadjacent vertices in $K_{3,3}$ for the values of $n$ in Exercise 19.

## Hint

Nonadjacent vertices lie in the same part, so read the diagonal blocks of $A^n$ from the previous exercise.

## Solution

With $A = \begin{pmatrix} 0 & J \\ J & 0 \end{pmatrix}$ and $J^2 = 3J$ as in Exercise 24,
$$A^2 = \begin{pmatrix} 3J & 0 \\ 0 & 3J \end{pmatrix},\quad A^3 = \begin{pmatrix} 0 & 9J \\ 9J & 0 \end{pmatrix},\quad A^4 = \begin{pmatrix} 27J & 0 \\ 0 & 27J \end{pmatrix},\quad A^5 = \begin{pmatrix} 0 & 81J \\ 81J & 0 \end{pmatrix}.$$
Nonadjacent vertices lie in the same part, so the entry is in a diagonal block: for $n = 2, 3, 4, 5$ the numbers are $\boxed{3, 0, 27, 0}$.

(Exercise 19 asks for $n = 2, 3, 4, 5$.)
