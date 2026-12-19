---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q013"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.1 Exercises (Graphs and Graph Models)"
paper_slug: "rosen-dm-7e-s10.1"
question_number: 13
question_label: "10.1 Exercise 13"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q013.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 671)"
rubric_files: []
has_diagram: false
---

## Problem

The **intersection graph** of a collection of sets $A_1, A_2, \dots, A_n$ is the graph that has a vertex for each of these sets and has an edge connecting the vertices representing two sets if these sets have a nonempty intersection. Construct the intersection graph of these collections of sets.

a) $A_1 = \{0, 2, 4, 6, 8\}$, $A_2 = \{0, 1, 2, 3, 4\}$, $A_3 = \{1, 3, 5, 7, 9\}$, $A_4 = \{5, 6, 7, 8, 9\}$, $A_5 = \{0, 1, 8, 9\}$
b) $A_1 = \{\dots, -4, -3, -2, -1, 0\}$, $A_2 = \{\dots, -2, -1, 0, 1, 2, \dots\}$, $A_3 = \{\dots, -6, -4, -2, 0, 2, 4, 6, \dots\}$, $A_4 = \{\dots, -5, -3, -1, 1, 3, 5, \dots\}$, $A_5 = \{\dots, -6, -3, 0, 3, 6, \dots\}$

## Hint

Check every pair of sets for a common element. In (b), note that $A_2$ is all integers, $A_3$ the even integers, $A_4$ the odd integers, $A_5$ the multiples of 3, and $A_1$ the nonpositive integers.

## Solution

a) Intersections: $A_1 \cap A_2 = \{0,2,4\}$, $A_1 \cap A_4 = \{6,8\}$, $A_1 \cap A_5 = \{0,8\}$, $A_2 \cap A_3 = \{1,3\}$, $A_2 \cap A_5 = \{0,1\}$, $A_3 \cap A_4 = \{5,7,9\}$, $A_3 \cap A_5 = \{1,9\}$, $A_4 \cap A_5 = \{8,9\}$, while $A_1 \cap A_3$ and $A_2 \cap A_4$ are empty. The intersection graph has edges $12, 14, 15, 23, 25, 34, 35, 45$.

b) $A_2 = \mathbb{Z}$ meets every set, $A_3$ (even integers), $A_4$ (odd integers) and $A_5$ (multiples of 3) each meet $A_1$ (nonpositive integers), and $A_3 \cap A_5$ (multiples of 6) and $A_4 \cap A_5$ (odd multiples of 3) are nonempty, but $A_3 \cap A_4 = \emptyset$. The edges are $12, 13, 14, 15, 23, 24, 25, 35, 45$.
