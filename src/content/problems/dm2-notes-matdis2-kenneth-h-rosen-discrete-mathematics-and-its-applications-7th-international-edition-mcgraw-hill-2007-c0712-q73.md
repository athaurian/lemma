---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q73"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For which values of $m$ and $n$ does the complete bipartite graph $K_{m,n}$ have an

a) Euler circuit?

b) Euler path?

## Hint

In $K_{m,n}$ the vertices of one part have degree $n$ and those of the other have degree $m$.

## Solution

$K_{m,n}$ is connected for $m, n \ge 1$. The $m$ vertices of one part have degree $n$, the $n$ vertices of the other have degree $m$.

a) Euler circuit: all degrees even, so $m$ and $n$ must both be even.

b) Euler path: at most two odd-degree vertices. The number of odd vertices is
$$\begin{cases} m + n & m, n \text{ odd}, \\ m & m \text{ even}, n \text{ odd}, \\ n & m \text{ odd}, n \text{ even}, \\ 0 & m, n \text{ even}. \end{cases}$$
So an Euler path exists iff $m$ and $n$ are both even, or $m = 2$ with $n$ odd, or $n = 2$ with $m$ odd, or $m = n = 1$. An Euler path without an Euler circuit requires the second, third or fourth case, i.e. one of $m, n$ equals 2 with the other odd (including $K_{1,1}$).
