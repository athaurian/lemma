---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q86"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 86
question_label: "Supp. #19"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. Devise an algorithm, based on the concept of interior vertices, that finds the length of the longest path between two vertices in a directed graph, or determines that there are arbitrarily long paths between these vertices.

## Hint

Generalize Warshall's algorithm: let $L_{ij}^{(k)}$ be the length of the longest path from $i$ to $j$ whose interior vertices lie among the first $k$ vertices, and update with a maximum instead of a Boolean or.

## Solution

Let the vertices be $1, \ldots, n$ and initialize

$$L_{ij}^{(0)} = \begin{cases} 0 & \text{if } i = j, \\ 1 & \text{if } (i, j) \text{ is an edge}, i \neq j, \\ -\infty & \text{otherwise}. \end{cases}$$

For $k = 1, \ldots, n$ update

$$L_{ij}^{(k)} = \max\left(L_{ij}^{(k-1)},\ L_{ik}^{(k-1)} + L_{kj}^{(k-1)}\right).$$

After step $k$, $L_{ij}^{(k)}$ is the length of the longest walk from $i$ to $j$ whose interior vertices are in $\{1, \ldots, k\}$ (and $-\infty$ if there is none).

If $L_{ii}^{(n)} > 0$ for some vertex $i$ that lies on a path from $u$ to $v$ (that is, $L_{ui}^{(n)} > -\infty$ and $L_{iv}^{(n)} > -\infty$), then that cycle can be traversed any number of times, so there are arbitrarily long paths from $u$ to $v$. Otherwise $L_{uv}^{(n)}$ is the length of the longest path from $u$ to $v$.

The algorithm runs in $O(n^3)$ steps, like Warshall's algorithm.
