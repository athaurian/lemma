---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q19"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.4 Exercises"
paper_slug: "rosen-dm-10-4"
question_number: 40
question_label: "40"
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
references:
  - kind: problem
    label: "Section 10.2 Exercise 7"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q043"
  - kind: problem
    label: "Section 10.2 Exercise 8"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q044"
  - kind: problem
    label: "Section 10.2 Exercise 9"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q045"
has_diagram: false
has_illegible: false
---

## Problem

Find a vertex basis for each of the directed graphs in Exercises 7–9 of Section 10.2.

A vertex basis in a directed graph $G$ is a minimal set $B$ of vertices of $G$ such that for each vertex $v$ of $G$ not in $B$ there is a path to $v$ from some vertex $B$.

## Hint

A vertex basis contains exactly one vertex from each strongly connected component that has no incoming edge from another component.

## Solution

**Exercise 7** (vertices $a, b, c, d$): nothing points into $b$, and from $b$ one reaches $a$ (edge $b \to a$), $c$ (edge $b \to c$) and $d$ (edge $b \to d$). So $\boxed{\{b\}}$ is a vertex basis.

**Exercise 8**: $a$ and $b$ are mutually reachable (edges in both directions), so they form one strongly connected component, and it has no incoming edges. The vertex $d$ has only a loop, so it is an isolated component with no incoming edges either. From $\{a, b\}$ one reaches $c$. Hence a vertex basis is $\boxed{\{a, d\}}$ (equivalently $\{b, d\}$).

**Exercise 9**: every vertex can be reached from every other (each pair of vertices is joined by edges in both directions in the figure), so the digraph is strongly connected and any single vertex is a vertex basis, for example $\boxed{\{a\}}$.

## Verification Note

The three digraphs are the problems of Section 10.2 Exercises 7–9 in the sibling chunk, referenced above: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q043, dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q044 and dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q045.
