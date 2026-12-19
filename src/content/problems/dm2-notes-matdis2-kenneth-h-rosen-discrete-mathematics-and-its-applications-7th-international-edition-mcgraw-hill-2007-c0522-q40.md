---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q40"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 40
question_label: "Exercise 40"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q40.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Describe the moves made by the Frame–Stewart algorithm, with $k$ chosen so that the fewest moves are required, for

a) 5 disks. b) 6 disks. c) 7 disks. d) 8 disks.

## Hint

Use $k$ minimal with $n \le k(k+1)/2$: move $n - k$ smallest disks to a spare peg, move the $k$ largest disks with the three-peg algorithm, then move the $n - k$ smallest disks onto the goal peg.

## Solution

Each move below transfers the top disk of the first peg to the second peg. The value of $k$ is the smallest integer with $n \le k(k+1)/2$.

a) $n = 5$: $k = 3$ (as $t_2 = 3 < 5 \le 6 = t_3$). The 2 smallest disks move $1 \to 2$ (3 moves), the 3 largest disks move $1 \to 4$ with the three-peg algorithm (7 moves), and the 2 smallest disks move $2 \to 4$ (3 moves), for 13 moves:
1→3, 1→2, 3→2, 1→4, 1→3, 4→3, 1→4, 3→1, 3→4, 1→4, 2→3, 2→4, 3→4

b) $n = 6$: $k = 3$. The 3 smallest disks move $1 \to 2$ (5 moves), the 3 largest disks move $1 \to 4$ (7 moves), and the 3 smallest disks move $2 \to 4$ (5 moves), for 17 moves:
1→4, 1→3, 1→2, 3→2, 4→2, 1→4, 1→3, 4→3, 1→4, 3→1, 3→4, 1→4, 2→1, 2→3, 2→4, 3→4, 1→4

c) $n = 7$: $k = 4$ (as $t_3 = 6 < 7 \le 10 = t_4$). The 3 smallest disks move $1 \to 2$ (5 moves), the 4 largest disks move $1 \to 4$ (15 moves), and the 3 smallest disks move $2 \to 4$ (5 moves), for 25 moves:
1→4, 1→3, 1→2, 3→2, 4→2, 1→3, 1→4, 3→4, 1→3, 4→1, 4→3, 1→3, 1→4, 3→4, 3→1, 4→1, 3→4, 1→3, 1→4, 3→4, 2→1, 2→3, 2→4, 3→4, 1→4

d) $n = 8$: $k = 4$. The 4 smallest disks move $1 \to 2$ (9 moves), the 4 largest disks move $1 \to 4$ (15 moves), and the 4 smallest disks move $2 \to 4$ (9 moves), for 33 moves:
1→4, 1→2, 1→3, 2→3, 1→2, 3→1, 3→2, 1→2, 4→2, 1→3, 1→4, 3→4, 1→3, 4→1, 4→3, 1→3, 1→4, 3→4, 3→1, 4→1, 3→4, 1→3, 1→4, 3→4, 2→1, 2→4, 2→3, 4→3, 2→4, 3→2, 3→4, 2→4, 1→4
