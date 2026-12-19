---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q207"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.5 Equivalence Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 207
question_label: "Exercise 45"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 638 / book p. 617)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

Which of these are partitions of the set $\mathbb{Z} \times \mathbb{Z}$ of ordered pairs of integers?

a) the set of pairs $(x, y)$, where $x$ or $y$ is odd; the set of pairs $(x, y)$, where $x$ is even; and the set of pairs $(x, y)$, where $y$ is even

b) the set of pairs $(x, y)$, where both $x$ and $y$ are odd; the set of pairs $(x, y)$, where exactly one of $x$ and $y$ is odd; and the set of pairs $(x, y)$, where both $x$ and $y$ are even

c) the set of pairs $(x, y)$, where $x$ is positive; the set of pairs $(x, y)$, where $y$ is positive; and the set of pairs $(x, y)$, where both $x$ and $y$ are negative

d) the set of pairs $(x, y)$, where $3 \mid x$ and $3 \mid y$; the set of pairs $(x, y)$, where $3 \mid x$ and $3 \nmid y$; the set of pairs $(x, y)$, where $3 \nmid x$ and $3 \mid y$; and the set of pairs $(x, y)$, where $3 \nmid x$ and $3 \nmid y$

e) the set of pairs $(x, y)$, where $x > 0$ and $y > 0$; the set of pairs $(x, y)$, where $x > 0$ and $y \le 0$; the set of pairs $(x, y)$, where $x \le 0$ and $y > 0$; and the set of pairs $(x, y)$, where $x \le 0$ and $y \le 0$

f) the set of pairs $(x, y)$, where $x \ne 0$ and $y \ne 0$; the set of pairs $(x, y)$, where $x = 0$ and $y \ne 0$; and the set of pairs $(x, y)$, where $x \ne 0$ and $y = 0$

## Hint

Each proposed family splits the plane according to independent conditions on $x$ and $y$. Check whether the cases are exhaustive and mutually exclusive.

## Solution

a) Not a partition: $(2, 1)$ lies in the first set (since $y$ is odd) and in the second (since $x$ is even).

b) Partition: each pair falls in exactly one of the three parity cases.

c) Not a partition: $(1, 1)$ lies in the first two sets, and $(0, 0)$ lies in none.

d) Partition: the four sets record the two divisibility conditions independently.

e) Partition: the four sets are the four sign cases for $(x, y)$.

f) Not a partition: $(0, 0)$ belongs to none of the three sets.
