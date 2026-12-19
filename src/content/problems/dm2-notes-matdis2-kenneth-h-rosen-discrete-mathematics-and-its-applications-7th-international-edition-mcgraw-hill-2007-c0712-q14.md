---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q14"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 35
question_label: "35"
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

Suppose that $v$ is an endpoint of a cut edge. Prove that $v$ is a cut vertex if and only if this vertex is not pendant.

## Hint

Removing a cut edge $e = \{v, w\}$ splits the graph into two components. Compare removing $v$ with removing $e$, and use the degree of $v$.

## Solution

Let $e = \{v, w\}$ be a cut edge of a connected graph $G$, so $G - e$ has exactly two components, one containing $v$ and one containing $w$.

($\Rightarrow$) Suppose $v$ is a cut vertex. Then $G - v$ is disconnected. Since $G - v$ is a subgraph of $G$ with $e$ and $v$ removed, the component of $G - e$ containing $v$ must contain at least one other vertex $u$ joined to $v$ (otherwise $G - v$ would just be the component containing $w$, hence connected). So $v$ has an edge other than $e$, and $\deg(v) \ge 2$: $v$ is not pendant.

($\Leftarrow$) Suppose $v$ is not pendant, so $\deg(v) \ge 2$ and there is an edge $\{v, u\} \neq e$ with $u$ in the same component of $G - e$ as $v$. Every path in $G$ from $u$ to $w$ must use $e$, because $G - e$ separates $u$ and $w$. Hence in $G - v$ there is no path from $u$ to $w$, so $G - v$ is disconnected and $v$ is a cut vertex. $\blacksquare$
