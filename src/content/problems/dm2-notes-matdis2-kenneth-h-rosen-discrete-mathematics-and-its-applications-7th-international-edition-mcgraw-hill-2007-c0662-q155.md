---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q155"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 46
question_label: "10.3 Exercise 46"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Suppose that $G$ and $H$ are isomorphic simple graphs. Show that their complementary graphs $\overline{G}$ and $\overline{H}$ are also isomorphic.

## Hint

Use the same isomorphism: an edge of the complement is exactly a nonedge of the graph.

## Solution

Let $f: V(G) \to V(H)$ be an isomorphism. For any two vertices $u,v$ of $G$,

$$\{u,v\} \in E(\overline{G}) \iff \{u,v\} \notin E(G) \iff \{f(u),f(v)\} \notin E(H) \iff \{f(u),f(v)\} \in E(\overline{H}),$$

where the middle equivalence uses the isomorphism $f$. So $f$ is also an isomorphism from $\overline{G}$ to $\overline{H}$, and the complements are isomorphic.
