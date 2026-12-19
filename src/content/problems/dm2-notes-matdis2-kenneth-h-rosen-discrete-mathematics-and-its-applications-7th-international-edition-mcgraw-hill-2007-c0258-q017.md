---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q017"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 17
question_label: "17"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

17. Show that if $n$ and $k$ are positive integers, then $\lceil n/k \rceil = \lfloor (n - 1)/k \rfloor + 1$.

## Hint

Divide $n - 1$ by $k$ with remainder: $n - 1 = qk + r$, $0 \le r < k$. Then study $n = qk + (r + 1)$.

## Solution

By the division algorithm, $n - 1 = qk + r$ with $0 \le r < k$, so $q = \lfloor (n-1)/k \rfloor$ and
$$n = qk + (r + 1), \qquad 1 \le r + 1 \le k.$$
Dividing by $k$ gives $n/k = q + (r+1)/k$ with $0 < (r+1)/k \le 1$. The ceiling of a number strictly between $q$ and $q+1$ inclusive of the upper end is $q + 1$, hence
$$\left\lceil \frac{n}{k} \right\rceil = q + 1 = \left\lfloor \frac{n-1}{k} \right\rfloor + 1.$$
