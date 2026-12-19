---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q25"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 712)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Describe the adjacency matrix of a graph with $n$ connected components when the vertices of the graph are listed so that vertices in each connected component are listed successively.

## Hint

There is never an edge between different components, so all entries outside the diagonal blocks vanish.

## Solution

Suppose the components have $n_1, n_2, \ldots, n_k$ vertices, listed in that order. The adjacency matrix is block diagonal:
$$A = \begin{pmatrix} A_1 & 0 & \cdots & 0 \\ 0 & A_2 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & A_k \end{pmatrix},$$
where $A_i$ is the $n_i \times n_i$ adjacency matrix of the $i$th component and each $0$ is a zero block. Indeed, if $u$ and $v$ lie in different components then $\{u, v\}$ is not an edge, so the corresponding entry is $0$. Non-zero entries can only occur when both endpoints lie in the same component. (For a simple graph each $A_i$ has $0$s on its diagonal and entries $0$ or $1$.)
