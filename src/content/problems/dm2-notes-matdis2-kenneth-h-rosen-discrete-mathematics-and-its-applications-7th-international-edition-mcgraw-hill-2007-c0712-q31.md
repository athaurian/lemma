---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q31"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 52
question_label: "52"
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

Show that if $G$ is a connected graph with $n$ vertices then

a) $\kappa(G) = n - 1$ if and only if $G = K_n$.

b) $\lambda(G) = n - 1$ if and only if $G = K_n$.

## Hint

For a non-complete graph, a nonadjacent pair leaves a vertex cut of size $n-2$, and some vertex has degree at most $n-2$.

## Solution

a) If $G = K_n$, then $\kappa(G) = n-1$ by definition. Conversely, suppose $G$ is connected and not complete, with nonadjacent $u \neq v$. Removing the $n-2$ vertices other than $u$ and $v$ leaves two isolated vertices, which is disconnected, so $\kappa(G) \le n-2$. Hence $\kappa(G) = n-1$ forces $G$ to be complete.

b) If $G = K_n$, then $\lambda(G) = n-1$: isolating one vertex requires deleting all $n-1$ edges at it, and fewer deletions leave a connected graph. Conversely, $\lambda(G) \le \min_v \deg(v)$ (deleting all edges at a vertex disconnects it). If $G$ is not complete, some vertex misses at least one edge, so $\deg(v) \le n-2$ for that vertex and $\lambda(G) \le n-2$. Hence $\lambda(G) = n-1$ forces every vertex to have degree $n-1$, i.e. $G = K_n$. $\blacksquare$
