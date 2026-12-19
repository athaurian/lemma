---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q200"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th international ed. - Section 10.4 Exercises (Connectivity)"
paper_slug: "rosen-dm-7e-s10.4"
question_number: 19
question_label: "10.4 Exercise 19"
points: null
language: "en"
topics:
  - "graphs"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0662-q200.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 711)"
rubric_files: []
has_diagram: false
---
## Problem

Find the number of paths of length $n$ between two different vertices in $K_4$ if $n$ is

a) $2$. b) $3$. c) $4$. d) $5$.

## Hint

In $K_4$ every vertex has three neighbours. Set up a recurrence between the number of paths that end at a different vertex and the number that return to the start.

## Solution

As Rosen defines it, a path is a sequence of edges, so vertices may repeat. Fix two different vertices $u$ and $v$ of $K_4$. Let $a_n$ be the number of paths of length $n$ from $u$ to $v$, and $c_n$ the number of paths of length $n$ from $u$ back to $u$.

A path of length $n$ from $u$ to $v$ comes either from a path of length $n - 1$ from $u$ to $u$ followed by the edge $uv$, or from a path of length $n - 1$ from $u$ to one of the two other vertices followed by its edge to $v$. By symmetry this gives
$$a_n = c_{n-1} + 2a_{n-1}, \qquad c_n = 3a_{n-1}$$
with $a_1 = 1$ and $c_1 = 0$.

a) $a_2 = c_1 + 2a_1 = 0 + 2 = 2$.

b) $c_2 = 3a_1 = 3$, so $a_3 = c_2 + 2a_2 = 3 + 4 = 7$.

c) $c_3 = 3a_2 = 6$, so $a_4 = c_3 + 2a_3 = 6 + 14 = 20$.

d) $c_4 = 3a_3 = 21$, so $a_5 = c_4 + 2a_4 = 21 + 40 = 61$.
