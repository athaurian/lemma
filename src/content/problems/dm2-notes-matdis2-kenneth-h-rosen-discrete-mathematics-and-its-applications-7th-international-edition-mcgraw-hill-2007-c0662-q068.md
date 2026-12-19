---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q068"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 32
question_label: "10.2 Exercise 32"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: false
---

## Problem

In this exercise we prove a theorem of Øystein Ore. Suppose that $G = (V, E)$ is a bipartite graph with bipartition $(V_1, V_2)$ and that $A \subseteq V_1$. Show that the maximum number of vertices of $V_1$ that are the endpoints of a matching of $G$ equals $\max_{A \subseteq V_1} \operatorname{def}(A)$, where $\operatorname{def}(A) = |A| - |N(A)|$. (Here, $\operatorname{def}(A)$ is called the deficiency of $A$.) [Hint: Form a larger graph by adding $\max_{A \subseteq V_1} \operatorname{def}(A)$ new vertices to $V_2$ and connect all of them to the vertices of $V_1$.]

## Hint

Prove an upper bound for every A, then apply Hall's theorem to the enlarged graph.

## Solution

Write $d = \max_{A \subseteq V_1} \operatorname{def}(A)$ and let $\nu$ be the maximum number of vertices of $V_1$ covered by a matching.

Upper bound: fix $A \subseteq V_1$. At most $|N(A)|$ vertices of $A$ can be matched into $V_2$, and at most $|V_1| - |A|$ vertices of $V_1 \setminus A$ can be matched at all, so $\nu \le |N(A)| + |V_1| - |A| = |V_1| - \operatorname{def}(A)$. Taking the maximum over $A$ gives $\nu \le |V_1| - d$.

Lower bound: form $H$ by adding $d$ new vertices to $V_2$, each adjacent to every vertex of $V_1$. For every $A \subseteq V_1$, $|N_H(A)| = |N_G(A)| + d \ge |A| - d + d = |A|$, so by Hall's theorem $H$ has a matching saturating $V_1$. At most $d$ of its edges end in the new vertices, so at least $|V_1| - d$ edges join $V_1$ to $V_2$ in $G$, giving $\nu \ge |V_1| - d$. Hence $\nu = |V_1| - \max_A \operatorname{def}(A)$.
