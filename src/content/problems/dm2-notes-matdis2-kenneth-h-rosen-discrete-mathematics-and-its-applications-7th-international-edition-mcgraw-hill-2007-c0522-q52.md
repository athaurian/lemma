---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q52"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 52
question_label: "Exercise 52"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 534)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that any recurrence relation for the sequence $\{a_n\}$ can be written in terms of $a_n$, $\nabla a_n$, $\nabla^2 a_n$, $\ldots$. The resulting equation involving the sequences and its differences is called a difference equation.

## Hint

A recurrence expresses $a_n$ in terms of finitely many earlier terms, and Exercise 50 rewrites each earlier term in differences.

## Solution

A recurrence relation has the form $a_n = F(a_{n-1}, a_{n-2}, \ldots, a_{n-k})$ for some fixed $k$. By Exercise 50, each $a_{n-j}$ with $1 \le j \le k$ can be written as
$$a_{n-j} = \sum_{i=0}^{j} (-1)^i \binom{j}{i} \nabla^i a_n,$$
a combination of $a_n, \nabla a_n, \ldots, \nabla^k a_n$. Substituting these expressions into the recurrence gives an equation
$$G(a_n, \nabla a_n, \ldots, \nabla^k a_n) = 0,$$
which is a difference equation.
