---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q29"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 29
question_label: "Exercise 29"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 533)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S(m, n)$ denote the number of onto functions from a set with $m$ elements to a set with $n$ elements. Show that $S(m, n)$ satisfies the recurrence relation
$$S(m, n) = n^m - \sum_{k=1}^{n-1} C(n, k)S(m, k)$$
whenever $m \ge n$ and $n > 1$, with the initial condition $S(m, 1) = 1$.

## Hint

Every function from an $m$-element set to an $n$-element set has an image of some size $k$, and there are $S(m, k)$ onto functions to each chosen image.

## Solution

Let $X$ be a set with $m$ elements and $Y$ one with $n$ elements. Every function $f : X \to Y$ has an image of some size $k$ with $1 \le k \le n$. Choosing the image ($C(n, k)$ ways) and then choosing an onto function from $X$ to it ($S(m, k)$ ways) counts every function exactly once, so
$$\sum_{k=1}^{n} C(n, k)S(m, k) = n^m.$$
For $n > 1$, isolating the $k = n$ term gives the stated recurrence. For $n = 1$ there is exactly one onto function to a one-element set, so $S(m, 1) = 1$.
