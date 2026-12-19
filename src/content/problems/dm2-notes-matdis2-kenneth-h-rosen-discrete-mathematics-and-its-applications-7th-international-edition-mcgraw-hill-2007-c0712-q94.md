---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0712-q94"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen Discrete Mathematics and Its Applications (7e) - Section 10.5 Exercises"
paper_slug: "rosen-dm-10-5"
question_number: 49
question_label: "49"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 727)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that there is a Gray code of order $n$ whenever $n$ is a positive integer, or equivalently, show that the $n$-cube $Q_n$, $n > 1$, always has a Hamilton circuit. [Hint: Use mathematical induction. Show how to produce a Gray code of order $n$ from one of order $n-1$.]

## Hint

List the strings of length $n$ as $0$ followed by a Gray code of order $n-1$, then $1$ followed by the same list traversed backwards.

## Solution

Induction on $n$. For $n = 1$, the list $0, 1$ is a Gray code.

Suppose $G = g_1, g_2, \ldots, g_{2^{n-1}}$ is a cyclic Gray code of order $n-1$ (each consecutive pair, and the last with the first, differs in exactly one bit). Define the order-$n$ list
$$0g_1, 0g_2, \ldots, 0g_{2^{n-1}}, 1g_{2^{n-1}}, 1g_{2^{n-2}}, \ldots, 1g_1.$$
Consecutive strings in $0g_1, \ldots, 0g_{2^{n-1}}$ differ in exactly one bit, as do consecutive strings in the reversed $1$-part. The junction $0g_{2^{n-1}}, 1g_{2^{n-1}}$ differs only in the first bit, and the last string $1g_1$ differs from the first $0g_1$ only in the first bit. So this is a cyclic Gray code of order $n$.

A cyclic Gray code is exactly a Hamilton circuit of $Q_n$: its $2^n$ strings are the vertices and consecutive strings (last to first included) are adjacent. Hence $Q_n$ has a Hamilton circuit for every $n \ge 2$.
