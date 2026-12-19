---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q162"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 53
question_label: "10.3 Exercise 53"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

For which integers $n$ is $C_n$ self-complementary?

## Hint

Compare the edge counts of $C_n$ and $K_n$.

## Solution

$C_n$ has $n$ edges and $K_n$ has $n(n-1)/2$ edges. For $C_n$ to be self-complementary, $K_n$ must have $2n$ edges, so $n(n-1)/2 = 2n$, that is, $n-1 = 4$ and $n = 5$. For $n = 5$ it works: $C_5$ is self-complementary because its complement is again a 5-cycle. So the only such $n$ is $n = 5$.
