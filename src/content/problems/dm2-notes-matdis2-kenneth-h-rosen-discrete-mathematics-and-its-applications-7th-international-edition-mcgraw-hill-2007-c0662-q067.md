---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q067"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 31
question_label: "10.2 Exercise 31"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose there is an integer $k$ such that every man on a desert island is willing to marry exactly $k$ of the women on the island and every woman on the island is willing to marry exactly $k$ of the men. Also, suppose that a man is willing to marry a woman if and only if she is willing to marry him. Show that it is possible to match the men and women on the island so that everyone is matched with someone that they are willing to marry.

## Hint

Apply Hall's theorem to the k-regular bipartite graph of willing couples; count edges from a subset A and from N(A).

## Solution

The willingness graph $G$ is bipartite with parts $M$ (men) and $W$ (women), and every vertex has degree $k$. For any $A \subseteq M$, the $k|A|$ edges incident with $A$ all end in $N(A)$, and $N(A)$ is incident with only $k|N(A)|$ edges in total, so $k|A| \le k|N(A)|$, i.e., $|N(A)| \ge |A|$. Hall's theorem gives a matching saturating $M$. Also $k|M| = |E| = k|W|$, so $|M| = |W|$ and the matching saturates both sides, that is, it is a perfect matching.
