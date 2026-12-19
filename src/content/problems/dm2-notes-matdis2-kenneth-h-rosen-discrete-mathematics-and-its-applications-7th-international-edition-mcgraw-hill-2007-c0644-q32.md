---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q32"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 32
question_label: "9.6 #32"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q32.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 652 / book p. 631)"
rubric_files: []
has_diagram: true
has_illegible: false
---

## Problem

32. Answer these questions for the partial order represented by this Hasse diagram.

![Hasse diagram of Exercise 32: a poset on thirteen elements a to m, drawn as three lower branches joined above into l and m](/diagrams/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q32-fig1.svg)

a) Find the maximal elements.

b) Find the minimal elements.

c) Is there a greatest element?

d) Is there a least element?

e) Find all upper bounds of $\{a, b, c\}$.

f) Find the least upper bound of $\{a, b, c\}$, if it exists.

g) Find all lower bounds of $\{f, g, h\}$.

h) Find the greatest lower bound of $\{f, g, h\}$, if it exists.

## Hint

In a Hasse diagram, maximal elements are the top vertices and minimal elements are the bottom vertices. An upper bound of a subset lies above every element of the subset, and the least upper bound is the lowest such bound.

## Solution

a) Maximal elements: $l$ and $m$.

b) Minimal elements: $a$, $b$, and $c$.

c) No greatest element: $l$ and $m$ are both maximal and neither lies above the other.

d) No least element: $a$, $b$, and $c$ are minimal and incomparable.

e) Upper bounds of $\{a, b, c\}$: $k$, $l$, and $m$. Indeed $a$ and $b$ lie below $k$ through $h$, and $c$ lies below $k$ through $g$, and $l$ and $m$ lie above $k$.

f) Least upper bound of $\{a, b, c\}$: $k$, since $k \prec l$ and $k \prec m$.

g) Lower bounds of $\{f, g, h\}$: none. The lower set of $\{f, g\}$ is $\{c, f, g\}$, while the lower set of $h$ is $\{a, b, d, e, h\}$, and the two are disjoint.

h) Greatest lower bound of $\{f, g, h\}$: it does not exist, because there is no lower bound.

## Answer

a) $l, m$  b) $a, b, c$  c) no  d) no  e) $k, l, m$  f) $k$  g) none  h) does not exist
