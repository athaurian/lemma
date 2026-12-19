---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q32"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 32
question_label: "Exercise 32"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q32.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In the Tower of Hanoi puzzle, suppose our goal is to transfer all $n$ disks from peg 1 to peg 3, but we cannot move a disk directly between pegs 1 and 3. Each move of a disk must be a move involving peg 2. As usual, we cannot place a disk on top of a smaller disk.

a) Find a recurrence relation for the number of moves required to solve the puzzle for $n$ disks with this added restriction.

b) Solve this recurrence relation to find a formula for the number of moves required to solve the puzzle for $n$ disks.

c) How many different arrangements are there of the $n$ disks on three pegs so that no disk is on top of a smaller disk?

d) Show that every allowable arrangement of the $n$ disks occurs in the solution of this variation of the puzzle.

## Hint

The largest disk must travel $1 \to 2 \to 3$, and each time the smaller disks must be stacked on the remaining peg.

## Solution

a) To move $n$ disks from peg 1 to peg 3: move the top $n - 1$ disks from peg 1 to peg 3 ($T_{n-1}$ moves), move the largest disk $1 \to 2$ (1 move), move the $n - 1$ disks from peg 3 to peg 1 ($T_{n-1}$ moves), move the largest disk $2 \to 3$ (1 move), and finally move the $n - 1$ disks from peg 1 to peg 3 ($T_{n-1}$ moves). This is optimal because the largest disk needs both moves and each transfer of the smaller stack between pegs 1 and 3 requires at least $T_{n-1}$ moves. Hence
$$T_n = 3T_{n-1} + 2, \quad T_1 = 2.$$

b) Iterating,
$$T_n = 3T_{n-1} + 2 = 3(3T_{n-2} + 2) + 2 = \cdots = 2(3^{n-1} + \cdots + 3 + 1) = 3^n - 1.$$

c) An arrangement is determined by choosing, independently for each disk, which peg holds it (the stacking order on a peg is then forced by size): $3^n$ arrangements.

d) Induct on $n$. Split the solution at the moment the largest disk is moved. During the first phase the $n - 1$ smaller disks run through every allowable arrangement with the largest disk on peg 1 (the transfer $1 \to 3$), during the middle phase with the largest disk on peg 2, and during the last phase with the largest disk on peg 3. By induction every arrangement of the smaller disks occurs in each phase, so every one of the $3 \cdot 3^{n-1} = 3^n$ arrangements of all $n$ disks occurs.
