---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q17"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 38
question_label: "38"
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

Show that an edge in a simple graph is a cut edge if and only if this edge is not part of any simple circuit in the graph.

## Hint

If $e = \{u, v\}$ lies on a circuit, the rest of that circuit is a $u$-$v$ path avoiding $e$. Conversely, a $u$-$v$ path in $G - e$ closes up with $e$ into a circuit.

## Solution

Let $e = \{u, v\}$ be an edge of a simple graph $G$.

($\Rightarrow$) Suppose $e$ lies on a simple circuit $C$. Removing $e$ from $C$ leaves a simple path from $u$ to $v$ that does not use $e$. Hence in $G - e$ the vertices $u$ and $v$ are connected, and every other pair of vertices is connected just as before, so $G - e$ has the same connected components as $G$. Thus $e$ is not a cut edge.

($\Leftarrow$) Suppose $e$ is not a cut edge. Then $G - e$ has the same connected components as $G$, so $u$ and $v$ (which are adjacent in $G$) lie in the same component of $G - e$. Let $P$ be a simple path from $u$ to $v$ in $G - e$. Adding the edge $e$ closes $P$ into a closed walk that starts and ends at $u$, has no repeated edges (the edges of $P$ are distinct and none equals $e$), and does not repeat $u$ in the middle. Such a closed walk contains a simple circuit, and that circuit contains $e$. $\blacksquare$
