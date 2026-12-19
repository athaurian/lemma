---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q144"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 144
question_label: "Exercise 17"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
references:
  - kind: problem
    label: "Exercise 16"
    id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q143"
---

## Problem

Find all circuits of length three in the directed graph in Exercise 16.

## Hint

A circuit of length three returns to its starting vertex after three edges. Check every triple $x \to y \to z \to x$ in the edge list of Exercise 16.

## Solution

The edges are $a \to a$, $a \to b$, $a \to d$, $a \to e$, $b \to c$, $b \to e$, $c \to b$, $c \to e$, $d \to e$, $e \to d$, $e \to e$.

A circuit of length three needs a cycle $x \to y \to z \to x$ on vertices. Checking the possible middle vertices:

- From $a$: $a \to b \to c \to a$ fails ($c \to a$ missing), $a \to b \to e \to a$ fails ($e \to a$ missing), $a \to d \to e \to a$ fails, $a \to e \to d \to a$ fails.
- From $b$: $b \to c \to e \to b$ fails ($e \to b$ missing), $b \to e \to d \to b$ fails ($d \to b$ missing).
- From $c$: $c \to b \to e \to c$ fails ($e \to c$ missing), $c \to e \to d \to c$ fails ($d \to c$ missing).

There are no circuits of length three using three distinct edges. The only length-three circuits are the trivial ones that traverse a loop three times, $a, a, a, a$ and $e, e, e, e$.