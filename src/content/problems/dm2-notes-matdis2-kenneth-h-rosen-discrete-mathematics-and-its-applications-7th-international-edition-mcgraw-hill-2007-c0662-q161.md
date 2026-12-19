---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q161"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.3 Exercises (Representing Graphs and Graph Isomorphism)"
paper_slug: "rosen-dm-7e-s10.3"
question_number: 52
question_label: "10.3 Exercise 52"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $G$ is a self-complementary simple graph with $v$ vertices, then $v \equiv 0$ or $1 \pmod 4$.

## Hint

$G$ and its complement split the edges of $K_v$ into two equal halves.

## Solution

If $G$ is self-complementary on $v$ vertices, then $G$ and $\overline{G}$ are edge-disjoint and together contain all edges of $K_v$. Since $G \cong \overline{G}$, both have the same number of edges, so

$$\frac{v(v-1)}{2} = 2\,|E(G)|$$

is even. Hence $v(v-1)$ is divisible by $4$. One of $v$, $v-1$ is even, so the even one must be divisible by $4$, that is, $v \equiv 0$ or $1 \pmod 4$.
