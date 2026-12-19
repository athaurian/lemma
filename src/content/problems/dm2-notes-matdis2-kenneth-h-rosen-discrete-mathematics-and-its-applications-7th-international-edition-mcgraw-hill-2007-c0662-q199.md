---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q199"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 18
question_label: "10.4 Exercise 18"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: false
---
## Problem

Show that all vertices visited in a directed path connecting two vertices in the same strongly connected component of a directed graph are also in this strongly connected component.

## Hint

If $x$ lies on a path from $u$ to $v$ and $u$, $v$ are in one component, combine $x \to v$ with $v \to u$ and $u \to x$.

## Solution

Let $C$ be a strong component containing $u$ and $v$, and let $x$ be a vertex visited by a directed path from $u$ to $v$. Then directed paths lead from $u$ to $x$ and from $x$ to $v$. Since $u$ and $v$ lie in $C$, a directed path also leads from $v$ to $u$.

Concatenating the path from $x$ to $v$ with the path from $v$ to $u$ gives a directed path from $x$ to $u$, and the path from $u$ to $x$ runs the other way. Hence $x$ and $u$ are mutually reachable, so $x$ lies in the same strong component $C$.
