---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q15"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 36
question_label: "36"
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

Show that a vertex $c$ in the connected simple graph $G$ is a cut vertex if and only if there are vertices $u$ and $v$, both different from $c$, such that every path between $u$ and $v$ passes through $c$.

## Hint

A vertex $c$ is a cut vertex exactly when $G - c$ is disconnected. Pick $u$ and $v$ in different components of $G - c$.

## Solution

($\Rightarrow$) Suppose $c$ is a cut vertex, so $G - c$ is disconnected. Choose vertices $u$ and $v$ lying in two different connected components of $G - c$. Both differ from $c$. Since $G$ is connected, some path from $u$ to $v$ exists in $G$. If a path from $u$ to $v$ avoided $c$, it would be a path in $G - c$, contradicting that $u$ and $v$ lie in different components. Hence every path from $u$ to $v$ passes through $c$.

($\Leftarrow$) Suppose $u \neq c$, $v \neq c$, and every path between $u$ and $v$ in $G$ passes through $c$. Then in $G - c$ there is no path from $u$ to $v$: any such path would also be a path in $G$ avoiding $c$. So $G - c$ is disconnected (it has $u$ and $v$ in different components), and $c$ is a cut vertex. $\blacksquare$
