---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q38"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 38
question_label: "Exercise 38"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q38.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the Reve's puzzle with three disks can be solved using five, and no fewer, moves.

## Hint

Try moving the two smaller disks out of the way, move the largest disk, then rebuild the stack.

## Solution

A five-move solution moves the stack from peg 1 to peg 4:
1→2, 1→3, 1→4, 3→4, 2→4
(Each move transfers the top disk of the first peg to the second.)

For the lower bound: the largest disk must end on peg 4, and when it makes its last move, the two smaller disks are off pegs 1 and 4 (they cannot be on peg 1, below the largest disk, nor on peg 4, where they would be under it). Moving both smaller disks off peg 1 takes at least two moves, the largest disk itself takes one move, and afterwards the two smaller disks must be moved onto peg 4, at least two more moves. Hence at least five moves are necessary.
