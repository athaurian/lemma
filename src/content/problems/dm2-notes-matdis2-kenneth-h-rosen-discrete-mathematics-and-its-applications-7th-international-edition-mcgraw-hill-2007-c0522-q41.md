---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q41"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 41
question_label: "Exercise 41"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that if $R(n)$ is the number of moves used by the Frame–Stewart algorithm to solve the Reve's puzzle with $n$ disks, where $k$ is chosen to be the smallest integer with $n \le k(k+1)/2$, then $R(n)$ satisfies the recurrence relation $R(n) = 2R(n-k) + 2^k - 1$, with $R(0) = 0$ and $R(1) = 1$.

## Hint

Break the algorithm into its three stages and count the moves in each.

## Solution

With $n$ disks and $k$ as chosen, the Frame–Stewart algorithm performs:

1. Move the $n - k$ smallest disks from peg 1 to peg 2, using all four pegs: $R(n-k)$ moves.
2. Move the $k$ largest disks from peg 1 to peg 4, using the three-peg Tower of Hanoi algorithm (the peg holding the smaller disks is unavailable): $2^k - 1$ moves.
3. Move the $n - k$ smallest disks from peg 2 to peg 4, using all four pegs: $R(n-k)$ moves.

Therefore
$$R(n) = 2R(n-k) + 2^k - 1.$$
With no disks there is nothing to do, $R(0) = 0$, and with one disk a single move suffices, $R(1) = 1$.
