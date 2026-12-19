---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q71"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 26
question_label: "26"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 726)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

For which values of $n$ do these graphs have an Euler circuit?

a) $K_n$

b) $C_n$

c) $W_n$

d) $Q_n$

## Hint

A connected graph has an Euler circuit exactly when every vertex has even degree.

## Solution

a) $K_n$ is $(n-1)$-regular: an Euler circuit exists exactly when $n-1$ is even, that is $n$ odd.

b) $C_n$ is 2-regular, so it has an Euler circuit (the cycle itself) for every $n \ge 3$.

c) $W_n$ has $n$ rim vertices of degree 3, which are odd, so it never has an Euler circuit.

d) $Q_n$ is $n$-regular and connected, so it has an Euler circuit exactly when $n$ is even.
