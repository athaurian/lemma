---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q071"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.2 Exercises (Graph Terminology and Special Types of Graphs)"
paper_slug: "rosen-dm-7e-s10.2"
question_number: 35
question_label: "10.2 Exercise 35"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 687)"
rubric_files: []
has_diagram: false
---

## Problem

How many vertices and how many edges do these graphs have?

a) $K_n$
b) $C_n$
c) $W_n$
d) $K_{m,n}$
e) $Q_n$

## Hint

Count the neighbors of each vertex and use the handshaking theorem, or count pairs.

## Solution

a) $K_n$: $n$ vertices, $\binom{n}{2} = n(n-1)/2$ edges.
b) $C_n$: $n$ vertices, $n$ edges.
c) $W_n$: $n+1$ vertices ($n$ cycle vertices plus the hub), $2n$ edges ($n$ on the cycle plus $n$ spokes).
d) $K_{m,n}$: $m+n$ vertices, $mn$ edges.
e) $Q_n$: $2^n$ vertices (bit strings), $n\,2^{n-1}$ edges (each of the $2^n$ vertices has degree $n$).
