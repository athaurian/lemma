---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q23"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 23
question_label: "Exercise 23"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q23.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 532)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

a) Find the recurrence relation satisfied by $S_n$, where $S_n$ is the number of regions into which three-dimensional space is divided by $n$ planes if every three of the planes meet in one point, but no four of the planes go through the same point.

b) Find $S_n$ using iteration.

## Hint

The $n$-th plane is cut by the previous $n - 1$ planes into as many regions as $n - 1$ lines in general position create in a plane.

## Solution

a) Adding the $n$-th plane: the previous $n - 1$ planes cut it in lines in general position, so the plane is divided into $R_{n-1} = 1 + \frac{(n-1)n}{2}$ regions, each splitting one existing region of space. Hence
$$S_n = S_{n-1} + \frac{(n-1)n}{2} + 1 \quad \text{for } n \ge 1,$$
with $S_0 = 1$.

b) Iterating,
$$S_n = 1 + n + \binom{n}{2} + \binom{n}{3} = 1 + n + \frac{n(n-1)}{2} + \frac{n(n-1)(n-2)}{6}.$$
