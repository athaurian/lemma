---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q08"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 29
question_label: "29"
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

Let $G = (V, E)$ be a simple graph. Let $R$ be the relation on $V$ consisting of pairs of vertices $(u, v)$ such that there is a path from $u$ to $v$ or such that $u = v$. Show that $R$ is an equivalence relation.

## Hint

Check reflexivity, symmetry, and transitivity from the definition of a path in an undirected graph.

## Solution

$R$ is reflexive: $u = u$, so $(u, u) \in R$ for every $u \in V$.

$R$ is symmetric: suppose $(u, v) \in R$. If $u = v$ then $(v, u) \in R$ trivially. Otherwise there is a path $u = x_0, x_1, \ldots, x_k = v$. Reversing it gives the path $v = x_k, x_{k-1}, \ldots, x_0 = u$, so $(v, u) \in R$.

$R$ is transitive: suppose $(u, v) \in R$ and $(v, w) \in R$. If $u = v$ or $v = w$ the conclusion is immediate. Otherwise there is a path from $u$ to $v$ and a path from $v$ to $w$. Concatenating them gives a walk from $u$ to $w$. Removing repeated vertices from a walk leaves a path from $u$ to $w$, so $(u, w) \in R$.

Hence $R$ is reflexive, symmetric, and transitive, i.e. an equivalence relation. Its equivalence classes are the connected components of $G$. $\blacksquare$
