---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q087"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 51
question_label: "10.2 Exercise 51"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 688)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---

## Problem

Draw all subgraphs of this graph.

![Graph for Exercise 51: four vertices a, b, c, d with edges ab, ac, ad, cd](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q087-fig1-fallback.png)

## Hint

Group the subgraphs by the nonempty vertex subset they use; a subset with k induced edges gives 2^k subgraphs.

## Solution

The graph has vertices $a,b,c,d$ and edges $\{a,b\},\{a,c\},\{a,d\},\{c,d\}$. Grouped by vertex subset, the number of subgraphs is $2^{e(S)}$:
- singletons $\{a\},\{b\},\{c\},\{d\}$: $1$ each, $4$ total;
- pairs: $\{a,b\},\{a,c\},\{a,d\},\{c,d\}$ give $2$ each and $\{b,c\},\{b,d\}$ give $1$ each, $10$ total;
- triples: $\{a,b,c\}$ and $\{a,b,d\}$ give $4$ each, $\{a,c,d\}$ gives $8$, $\{b,c,d\}$ gives $2$, $18$ total;
- all four vertices: $2^4 = 16$.

Total $4+10+18+16 = 48$ subgraphs. Each is obtained by choosing a vertex subset and then any subset of the edges induced by it.
