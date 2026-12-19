---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q178"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 69
question_label: "10.3 Exercise 69"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 699)"
rubric_files: []
has_diagram: false
---

## Problem

What is the product of the incidence matrix and its transpose for an undirected graph?

## Hint

The $(i,j)$ entry of $M M^{T}$ is the dot product of rows $i$ and $j$ of $M$.

## Solution

Let $M$ be the $n \times m$ incidence matrix. The $(i,j)$ entry of $M M^{T}$ is the dot product of rows $i$ and $j$. For $i = j$ this counts the edges incident with $v_i$, giving the degree of $v_i$. For $i \neq j$ it counts the edges incident with both $v_i$ and $v_j$, that is, the number of edges joining them. Hence

$$M M^{T} = A + D,$$

where $A$ is the adjacency matrix and $D$ is the diagonal matrix of degrees.
