---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q159"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 159
question_label: "Exercise 32"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Devise an algorithm using the concept of interior vertices in a path to find the length of the shortest path between two vertices in a directed graph, if such a path exists.

## Hint

Track distances instead of reachability in the Warshall-style dynamic program: after stage $k$ keep the shortest path length using only interior vertices from $\{1, \dots, k\}$.

## Solution

Use a distance matrix $D$ with rows and columns indexed by the $n$ vertices. The entry $d_{ij}$ is the length of the shortest path from $i$ to $j$ found so far, with $d_{ij} = \infty$ when no path is known.

Initialization: $d_{ii} = 0$, $d_{ij} = 1$ if there is an edge $i \to j$, and $d_{ij} = \infty$ otherwise.

Loop: for $k = 1$ to $n$, for all $i$ and $j$ set

$$d_{ij} := \min(d_{ij},\ d_{ik} + d_{kj}).$$

Output: after the loop, $d_{ij}$ is the length of a shortest path from $i$ to $j$, or $\infty$ if no path exists.

Justification: let $d_{ij}^{(k)}$ be the value after $k$ passes. The claim, proved by induction on $k$, is that $d_{ij}^{(k)}$ is the minimum length of a path from $i$ to $j$ whose interior vertices all lie in $\{1, \dots, k\}$. A shortest path with interior vertices in $\{1, \dots, k\}$ either avoids $k$, giving the value $d_{ij}^{(k-1)}$, or passes through $k$ exactly once, splitting into a path from $i$ to $k$ and a path from $k$ to $j$ whose interiors lie in $\{1, \dots, k-1\}$, giving $d_{ik}^{(k-1)} + d_{kj}^{(k-1)}$. The update takes the minimum over the two cases. For $k = n$ every path has all interior vertices in $\{1, \dots, n\}$, so the final matrix holds the shortest path lengths. Sums involving $\infty$ are treated as $\infty$, and the algorithm uses $O(n^3)$ operations.
