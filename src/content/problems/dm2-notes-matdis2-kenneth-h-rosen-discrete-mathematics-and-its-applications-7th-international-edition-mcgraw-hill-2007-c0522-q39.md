---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q39"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 39
question_label: "Exercise 39"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q39.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the Reve's puzzle with four disks can be solved using nine, and no fewer, moves.

## Hint

Use the Frame–Stewart strategy with $k = 3$, and count the moves needed to clear the two pegs used by the largest disk.

## Solution

A nine-move solution moves the stack from peg 1 to peg 4:
1→2, 1→4, 1→3, 4→3, 1→4, 3→1, 3→4, 1→4, 2→4

For the lower bound, consider the last move of the largest disk. Just before it, the three smaller disks lie on the two pegs other than the one holding the largest disk and its destination, and just after it they must be gathered onto the destination peg. Clearing a peg of three disks onto two pegs takes at least four moves: the largest of the three can move only when the other two are stacked on a single peg, which takes three moves, and one more move puts it on the free peg. By time reversal, gathering three disks from two pegs onto one peg also takes at least four moves. Hence at least $4 + 1 + 4 = 9$ moves are necessary.
