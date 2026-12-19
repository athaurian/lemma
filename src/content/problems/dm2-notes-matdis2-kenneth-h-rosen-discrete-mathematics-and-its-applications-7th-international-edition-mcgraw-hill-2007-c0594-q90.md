---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q90"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 90
question_label: "Exercise 31"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 611 / book p. 590)"
rubric_files: []
references:
  - kind: example
    label: "Example 3"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 605
    excerpt: >-
      Let $R$ be the relation on $\mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}^{+}$ consisting of triples $(a, b,
      m)$, where $a$, $b$, and $m$ are integers with $m \ge 1$ and $a \equiv b \pmod{m}$.
has_diagram: false
has_illegible: false
---

## Problem

31. Determine whether there is a primary key for the relation in Example 3.

## Hint

Modulo 1 every pair of integers is congruent, so fix one component and vary another.

## Solution

No primary key exists. In the relation of Example 3 no single domain determines the triple:

- $(0, b, 1) \in R$ for every integer $b$, since $0 \equiv b \pmod{1}$. So the first domain does not determine the triple.
- $(a, 0, 1) \in R$ for every integer $a$, for the same reason. So the second domain does not determine the triple.
- $(0, 0, m) \in R$ for every positive integer $m$, since $0 \equiv 0 \pmod{m}$. So the third domain does not determine the triple.

Hence no domain is a primary key.
