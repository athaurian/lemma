---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q198"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 17
question_label: "10.4 Exercise 17"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: false
---
## Problem

Show that if $G = (V, E)$ is a directed graph, then the strong components of two vertices $u$ and $v$ of $V$ are either the same or disjoint. [Hint: Use Exercise 16.]

## Hint

Exercise 16 shows that mutual reachability is transitive, so it behaves like equality.

## Solution

Call two vertices equivalent when they are mutually reachable. The relation is reflexive, since a vertex is reachable from itself by the path of length $0$, symmetric by definition, and transitive by Exercise 16. Hence it is an equivalence relation, and its equivalence classes are exactly the strong components. The classes of an equivalence relation are either identical or disjoint, which proves the claim.

Concretely, suppose the strong components of $u$ and $v$ share a vertex $w$. Then $u$ and $w$ are mutually reachable, and so are $w$ and $v$, hence Exercise 16 gives that $u$ and $v$ are mutually reachable. Every vertex reachable from $u$ is then reachable from $v$, and conversely, so the two components coincide.
