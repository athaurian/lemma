---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q61"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 61
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 610 / book p. 589)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

2. Which 4-tuples are in the relation $\{(a, b, c, d) \mid a, b, c, \text{ and } d \text{ are positive integers with } abcd = 6\}$?

## Hint

Factor $6 = 2 \cdot 3$ and decide how the prime factors can be distributed among four positive integer components.

## Solution

If $a, b, c, d$ are positive integers with $abcd = 6$, the multiset of their values is either $\{6, 1, 1, 1\}$ or $\{3, 2, 1, 1\}$. Since the tuple is ordered, every ordering of these values occurs.

The 4 orderings of $(6, 1, 1, 1)$ are
$$(6, 1, 1, 1), (1, 6, 1, 1), (1, 1, 6, 1), (1, 1, 1, 6),$$
and the 12 orderings of $(3, 2, 1, 1)$ are
$$(3, 2, 1, 1), (3, 1, 2, 1), (3, 1, 1, 2), (2, 3, 1, 1), (2, 1, 3, 1), (2, 1, 1, 3),$$
$$(1, 3, 2, 1), (1, 3, 1, 2), (1, 2, 3, 1), (1, 2, 1, 3), (1, 1, 3, 2), (1, 1, 2, 3).$$
Hence the relation contains $4 + 12 = 16$ tuples.
