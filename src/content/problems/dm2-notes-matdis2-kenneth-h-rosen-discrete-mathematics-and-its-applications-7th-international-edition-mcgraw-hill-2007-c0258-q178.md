---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q178"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

28. Use the Chinese remainder theorem to show that an integer $a$, with $0 \le a < m = m_1 m_2 \cdots m_n$, where the positive integers $m_1, m_2, \ldots, m_n$ are pairwise relatively prime, can be represented uniquely by the $n$-tuple $(a \bmod m_1, a \bmod m_2, \ldots, a \bmod m_n)$.

## Hint

Two integers with the same tuple differ by a multiple of every $m_i$, hence of $m$.

## Solution

Existence: the tuple $(a \bmod m_1, \ldots, a \bmod m_n)$ is defined for every $a$.

Injectivity: suppose $a$ and $a'$ have the same tuple. Then $m_i \mid (a - a')$ for every $i$. Since the $m_i$ are pairwise relatively prime, their product $m$ divides $a - a'$. If $0 \le a, a' < m$, then $|a - a'| < m$, hence $a = a'$.

Surjectivity: both the set of integers $0 \le a < m$ and the set of tuples have exactly $m$ elements, and the map is injective, so it is a bijection. Equivalently, the Chinese remainder theorem constructs a solution for any tuple. Hence each $a$ with $0 \le a < m$ corresponds to exactly one tuple.
