---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522-q45"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 8.1 Applications of Recurrence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0522"
question_number: 45
question_label: "Exercise 45"
points: null
language: "en"
topics:
  - "advanced-counting"
difficulty: 3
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

Show that $R(n)$ is $O(\sqrt{n}2^{\sqrt{2n}})$.

## Hint

Bound the sum in Exercise 43 by $k2^k$ and use $n > (k-1)k/2$ to bound $k$ in terms of $n$.

## Solution

By Exercise 43,
$$R(n) \le \sum_{i=1}^{k} i2^{i-1} = (k-1)2^k + 1 \le k2^k.$$
Since $k$ is the smallest integer with $n \le k(k+1)/2$, we have $n > (k-1)k/2 \ge (k-1)^2/2$, hence $k - 1 < \sqrt{2n}$ and $k \le \sqrt{2n} + 1$. Therefore
$$R(n) \le k2^k \le (\sqrt{2n} + 1)2^{\sqrt{2n}+1} = O(\sqrt{n}2^{\sqrt{2n}}).$$
