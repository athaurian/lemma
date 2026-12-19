---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q145"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 145
question_label: "Exercise 18"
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

Determine whether there is a path in the directed graph in Exercise 16 beginning at the first vertex given and ending at the second vertex given.

a) $a, b$
b) $b, a$
c) $b, b$
d) $a, e$
e) $b, d$
f) $c, d$
g) $d, d$
h) $e, a$
i) $e, c$

## Hint

Compute which vertices are reachable from each starting vertex by following edges repeatedly.

## Solution

From the edges of Exercise 16, the reachable sets are:

- from $a$: $\{a, b, c, d, e\}$,
- from $b$: $\{b, c, d, e\}$,
- from $c$: $\{b, c, d, e\}$,
- from $d$: $\{d, e\}$,
- from $e$: $\{d, e\}$.

Hence:

a) $a, b$: yes ($a \to b$).
b) $b, a$: no, $a$ is not reachable from $b$.
c) $b, b$: yes ($b \to c \to b$, and also the trivial path of length zero).
d) $a, e$: yes ($a \to e$).
e) $b, d$: yes ($b \to e \to d$).
f) $c, d$: yes ($c \to e \to d$).
g) $d, d$: yes ($d \to e \to d$).
h) $e, a$: no.
i) $e, c$: no.