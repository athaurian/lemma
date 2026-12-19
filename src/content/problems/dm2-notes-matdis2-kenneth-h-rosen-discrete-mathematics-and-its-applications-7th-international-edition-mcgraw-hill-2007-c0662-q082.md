---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q082"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 46
question_label: "10.2 Exercise 46"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: false
---

## Problem

Use Exercise 45 to construct a recursive algorithm for determining whether a nonincreasing sequence of positive integers is graphic.

## Hint

At each step reduce the sequence by the Havel–Hakimi operation and recurse.

## Solution

Algorithm Graphic($d_1,\dots,d_n$), with the sequence nonincreasing:

1. If all terms are $0$, return true. If any term is negative or $d_1 > n-1$, return false.
2. Form $S' = (d_2-1,\dots,d_{d_1+1}-1,d_{d_1+2},\dots,d_n)$ (if $n = 1$ and $d_1 = 0$, return true; if $d_1 > 0$ and fewer than $d_1$ terms remain, return false).
3. Sort $S'$ into nonincreasing order and return Graphic($S'$).

By Exercise 45 the original sequence is graphic if and only if $S'$ is, so the recursion is correct. It terminates because the number of terms decreases by one each call.
