---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q193"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 12
question_label: "10.4 Exercise 12"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q193.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: true
diagram_fallback: true
audit_notes:
  - "Figure embedded as a monochrome raster crop of the source page (diagram fallback)."
---
## Problem

Determine whether each of these graphs is strongly connected and if not, whether it is weakly connected.

![Three directed graphs labelled a, b and c](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q193-fig1-fallback.png)

## Hint

A directed graph is strongly connected when every vertex is reachable from every other vertex, and weakly connected when its underlying undirected graph is connected.

## Solution

a) Not strongly connected: $a$ is a sink, since the only arc at $a$ is $f \to a$. It is weakly connected, because the underlying undirected graph is connected.

b) Strongly connected: the directed cycle $a \to b \to c \to d \to e \to f \to a$ passes through all six vertices, so every vertex can reach every other.

c) Not strongly connected: $a$ is a source, since only $a \to g$ leaves it, and $d$ is a sink, since no arc leaves $d$. It is weakly connected, because the underlying undirected graph is connected.
