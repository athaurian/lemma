---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q040"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

40. Prove that if $n$ is an odd positive integer, then $n^2 \equiv 1 \pmod 8$.

## Hint

Write $n = 2k + 1$ and note that one of $k$, $k + 1$ is even.

## Solution

Let $n = 2k + 1$. Then
$$n^2 - 1 = (n-1)(n+1) = (2k)(2k+2) = 4k(k+1).$$
The product $k(k+1)$ of consecutive integers is even, say $k(k+1) = 2t$. Then $n^2 - 1 = 8t$, hence $8 \mid (n^2 - 1)$ and $n^2 \equiv 1 \pmod 8$.
