---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q102"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 66
question_label: "10.2 Exercise 66"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Describe an algorithm to decide whether a graph is bipartite based on the fact that a graph is bipartite if and only if it is possible to color its vertices two different colors so that no two vertices of the same color are adjacent.

## Hint

Grow a 2-coloring from one vertex with BFS and check every edge for a color conflict.

## Solution

Algorithm:

1. Start with every vertex uncolored. Pick an uncolored vertex $s$, color it red, and put it in a queue.
2. While the queue is nonempty, remove a vertex $u$. For each neighbor $w$ of $u$: if $w$ is uncolored, color it with the opposite color and enqueue it; if $w$ already has the same color as $u$, return "not bipartite".
3. When the queue empties, repeat step 1 for any remaining uncolored vertex (this handles disconnected graphs).
4. If no conflict was found, return "bipartite".

Correctness: a conflict means an edge with both ends the same color in every possible 2-coloring forced so far, and if no conflict occurs the two color classes form a bipartition. The running time is $O(|V| + |E|)$.
