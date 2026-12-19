---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q01"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 22
question_label: "22"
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
has_diagram: true
has_illegible: false
---

## Problem

Use paths either to show that these graphs are not isomorphic or to find an isomorphism between them.

![Graphs G and H of Exercise 22: two eight-vertex graphs drawn as octagons with chords](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q01-fig1.svg)

## Hint

Match vertices of equal degree, then extend the matching so that neighbourhoods correspond.

## Solution

The graphs are isomorphic. The map $f$ with
$$f(u_1) = v_2,\ f(u_2) = v_1,\ f(u_3) = v_3,\ f(u_4) = v_4,\ f(u_5) = v_8,\ f(u_6) = v_7,\ f(u_7) = v_5,\ f(u_8) = v_6$$
preserves adjacency. Checking the neighbourhood of each vertex:
$$
\begin{gathered}
N(u_1) = \{u_2,u_3,u_8\} \mapsto \{v_1,v_3,v_6\} = N(v_2), \\
N(u_2) = \{u_1,u_3,u_5\} \mapsto \{v_2,v_3,v_8\} = N(v_1), \\
N(u_3) = \{u_1,u_2,u_4\} \mapsto \{v_2,v_1,v_4\} = N(v_3), \\
N(u_4) = \{u_3,u_5,u_7\} \mapsto \{v_3,v_8,v_5\} = N(v_4), \\
N(u_5) = \{u_4,u_6,u_2\} \mapsto \{v_4,v_7,v_1\} = N(v_8), \\
N(u_6) = \{u_7,u_5,u_8\} \mapsto \{v_5,v_8,v_6\} = N(v_7), \\
N(u_7) = \{u_6,u_8,u_4\} \mapsto \{v_7,v_6,v_4\} = N(v_5), \\
N(u_8) = \{u_7,u_1,u_6\} \mapsto \{v_5,v_2,v_7\} = N(v_6).
\end{gathered}
$$
Since $f$ is a bijection and every adjacency maps to an adjacency, $f$ is an isomorphism.
