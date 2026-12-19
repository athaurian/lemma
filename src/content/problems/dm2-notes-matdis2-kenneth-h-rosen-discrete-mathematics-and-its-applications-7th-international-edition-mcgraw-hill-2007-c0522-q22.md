---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q22"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 22
question_label: "Exercise 22"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q22.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find the recurrence relation satisfied by $R_n$, where $R_n$ is the number of regions into which the surface of a sphere is divided by $n$ great circles (which are the intersections of the sphere and planes passing through the center of the sphere), if no three of the great circles go through the same point.

b) Find $R_n$ using iteration.

## Hint

Each new great circle meets the previous $n - 1$ circles in $2(n - 1)$ points and is split into that many arcs.

## Solution

a) Adding the $n$-th great circle: it meets each of the previous $n - 1$ great circles in two points, so it is divided into $2(n - 1)$ arcs, and each arc splits one existing region. Hence
$$R_n = R_{n-1} + 2(n-1) \quad \text{for } n \ge 2,$$
with $R_1 = 2$.

b) Iterating,
$$R_n = 2 + 2(1 + 2 + \cdots + (n-1)) = 2 + n(n-1) = n^2 - n + 2.$$
