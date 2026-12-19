---
id: "dm2-slides-03-relasi-part-2-q11"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - Relasi (Part 2)"
paper_slug: "dm2-slides-03-relasi-part-2"
question_number: 11
question_label: "Slide 22"
points: null
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/03 - Relasi/03 - Relasi - Part 2.pdf (p. 22)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide theorem with a proof prompt. The deck prints no academic year, term, or point weights."
  - "The slide prints a universal quantifier (forall k) where an existential one is intended. The statement is kept verbatim and the solution proves the intended version."
---

## Problem

Jika $P = \{A_1, A_2, A_3, \ldots, A_n\}$ adalah sebuah partisi pada himpunan $A$, maka relasi $R = \{(x, y) \mid \forall k, 1 \le k \le n, x \in A_k \text{ dan } y \in A_k\}$ pada $A$ merupakan suatu relasi ekuivalen.

Bagaimana membuktikannya?

## Hint

Show that $R$ is reflexive, symmetric, and transitive. Each step uses that the blocks of a partition are disjoint and cover $A$.

## Solution

**A note on the quantifier.** The slide prints $\forall k$, but with the universal quantifier and a partition into more than one block the relation is empty: no element lies in every block, so $R$ would not be reflexive. The intended statement, and the one the slide's proof plan proves, uses $\exists k$: $x$ and $y$ lie in a common block. We prove that statement.

- **Reflexive.** For $x \in A$, the covering property of $P$ gives a block $A_k$ with $x \in A_k$. Taking the same block for both coordinates, $x\,R\,x$.
- **Symmetric.** If $x\,R\,y$, then $x$ and $y$ lie in a common block $A_k$. The same $k$ shows $y \in A_k$ and $x \in A_k$, which gives $y\,R\,x$.
- **Transitive.** If $x\,R\,y$ and $y\,R\,z$, then $x, y \in A_j$ and $y, z \in A_k$ for blocks $A_j$ and $A_k$. Since $y$ lies in both and distinct blocks are disjoint, $j = k$ and $x, z \in A_j$, so $x\,R\,z$.

Therefore $R$ is an equivalence relation. Its equivalence classes are exactly the blocks $A_1, \ldots, A_n$.
