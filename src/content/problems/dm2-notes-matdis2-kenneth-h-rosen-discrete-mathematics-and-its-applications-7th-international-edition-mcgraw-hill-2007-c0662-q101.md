---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q101"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 65
question_label: "10.2 Exercise 65"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 689)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $G$ is a simple graph with $n$ vertices, then the union of $G$ and $\overline{G}$ is $K_n$.

## Hint

Every pair of vertices is an edge in exactly one of the two graphs.

## Solution

Both $G$ and $\overline{G}$ have the same vertex set $V$ with $|V| = n$. For any two distinct vertices $u,v$, exactly one of the statements " $\{u,v\}$ is an edge of $G$ " and " $\{u,v\}$ is an edge of $\overline{G}$ " holds. Hence the union contains every one of the $\binom{n}{2}$ pairs, that is, it is $K_n$.
