---
id: "dm1-notes-rosen-discrete-math-8e-c0354-q105"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. - Section 5.2 Exercises"
paper_slug: "dm1-rosen-8e-c0354-s52"
question_number: 20
question_label: "20**"
points: null
language: "en"
topics:
  - "strong-induction"
  - "counting-rules"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (book p. 364)"
rubric_files: []
references: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that $P$ is a simple polygon with vertices $v_1, v_2, \ldots, v_n$ listed so that consecutive vertices are connected by an edge, and $v_1$ and $v_n$ are connected by an edge. A vertex $v_i$ is called an ear if the line segment connecting the two vertices adjacent to $v_i$ is an interior diagonal of the simple polygon. Two ears $v_i$ and $v_j$ are called nonoverlapping if the interiors of the triangles with vertices $v_i$ and its two adjacent vertices and $v_j$ and its two adjacent vertices do not intersect. Prove that every simple polygon with at least four vertices has at least two nonoverlapping ears.

## Hint

Take any triangulation of the polygon. Its dual graph (triangles as nodes, adjacency across diagonals) is a tree with $n-2$ nodes. A leaf of this tree is an ear, and two leaves give triangles with disjoint interiors, hence nonoverlapping ears.

## Solution

**Proof.** Triangulate the simple polygon $P$ with $n \ge 4$ vertices. The triangulation has $n-2 \ge 2$ triangles. Form the dual graph $T$: one node per triangle, with two nodes adjacent when the triangles share a diagonal.

$T$ is a tree. It is connected because the polygon is connected and the triangles are glued along diagonals. It has no cycle: a cycle of triangles would enclose a region containing no triangle of the triangulation, contradicting that the triangles cover the polygon. (Equivalently, each diagonal is shared by exactly two triangles and the number of diagonal adjacencies is $n-3 = (n-2) - 1$.)

Every tree with at least two nodes has at least two leaves. A leaf triangle has exactly one neighbor in $T$, so two of its three sides are sides of the polygon (only one side is a diagonal). Its third vertex - the vertex of the polygon opposite the diagonal - is then an ear: the segment joining its two neighbors is exactly that diagonal, an interior diagonal.

Choose two distinct leaves, giving two ear triangles. Distinct triangles of a triangulation have disjoint interiors, so the two ears are nonoverlapping. Hence $P$ has at least two nonoverlapping ears.
