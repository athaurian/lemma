---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q29"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 50
question_label: "50"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q29.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 713)"
rubric_files: []
has_diagram: true
has_illegible: false
audit_notes:
  - "Graphs rebuilt from the PDF vector drawing commands (dots and edges) and checked against the page render."
---

## Problem

For each of these graphs, find $\kappa(G)$, $\lambda(G)$, and $\min_{v \in V} \deg(v)$, and determine which of the two inequalities in $\kappa(G) \le \lambda(G) \le \min_{v \in V} \deg(v)$ are strict.

![The four graphs (a), (b), (c) and (d) of Exercise 50](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q29-fig1.svg)

## Hint

For $\kappa$ look for a cut vertex or a small vertex cut, for $\lambda$ a small edge cut, and compare with the minimum degree.

## Solution

a) The degrees are $\deg(b) = 4$ and $2$ for $a, c, d, e$, so $\delta = 2$. $b$ is a cut vertex, so $\kappa = 1$. There is no bridge but deleting $\{a,b\}$ and $\{a,e\}$ isolates $a$, so $\lambda = 2$. Thus $\kappa = 1 < \lambda = \delta = 2$: only the first inequality is strict.

b) The degrees are $3$ for $a, b, h, e$ and at least $3$ elsewhere, so $\delta = 3$. $c$ is a cut vertex separating $\{a,b,h\}$ from $\{d,e,f,g\}$, so $\kappa = 1$. No two edges disconnect the graph, while deleting the three edges at $a$ isolates $a$, so $\lambda = 3$. Thus $\kappa = 1 < \lambda = \delta = 3$: only the first inequality is strict.

c) This graph has $\delta = 3$ (only $h$ and $i$ have degree $4$). Deleting three edges at $h$ or a suitable set of three vertices disconnects it, and no vertex or pair of vertices or edges does, so $\kappa = \lambda = 3 = \delta$: neither inequality is strict.

d) This is the octahedral graph $K_{2,2,2}$, which is $4$-regular, so $\delta = 4$. It is $4$-vertex-connected and $4$-edge-connected, $\kappa = \lambda = 4 = \delta$: neither inequality is strict.

## Verification Note

The script below rebuilds each graph and computes $\kappa$ (by trying all vertex subsets), $\lambda$ (by trying all edge subsets) and $\delta$, confirming the values above.
