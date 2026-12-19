---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q89"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.2 n-ary Relations and Their Applications - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 89
question_label: "Exercise 30"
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
    label: "Example 2"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 605
    excerpt: >-
      Let $R$ be the relation on $\mathbb{Z} \times \mathbb{Z} \times \mathbb{Z}$ consisting of all triples of
      integers $(a, b, c)$ in which $a$, $b$, and $c$ form an arithmetic progression. That is, $(a, b, c) \in R$ if
      and only if there is an integer $k$ such that $b = a + k$ and $c = a + 2k$, or equivalently, such that $b - a
      = k$ and $c - b = k$.
has_diagram: false
has_illegible: false
---

## Problem

30. Determine whether there is a primary key for the relation in Example 2.

## Hint

A primary key must determine the whole triple, so check whether fixing one component fixes the other two.

## Solution

No primary key exists. In the relation of Example 2 no single domain determines the triple:

- All triples $(0, k, 2k)$ with $k \in \mathbb{Z}$ belong to $R$ and share first component $0$.
- All triples $(t, 0, -t)$ with $t \in \mathbb{Z}$ belong to $R$ and share second component $0$.
- All triples $(2t, t, 0)$ with $t \in \mathbb{Z}$ belong to $R$ and share third component $0$.

Each listed triple is an arithmetic progression, and within each list all triples are distinct while sharing one component value. Hence no domain is a primary key.
