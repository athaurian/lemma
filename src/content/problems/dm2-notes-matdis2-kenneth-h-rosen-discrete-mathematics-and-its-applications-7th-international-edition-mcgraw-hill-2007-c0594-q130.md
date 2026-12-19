---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q130"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 130
question_label: "Exercise 3"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation $\{(a, b) \mid a \text{ divides } b\}$ on the set of integers. What is the symmetric closure of $R$?

## Hint

A symmetric relation containing $R$ must also contain the reverse of each pair, that is, $R^{-1}$.

## Solution

A pair $(a, b)$ lies in $R^{-1}$ exactly when $(b, a) \in R$, that is, when $b$ divides $a$. Hence the symmetric closure is

$$R \cup R^{-1} = \{(a, b) \mid a \text{ divides } b \text{ or } b \text{ divides } a\}.$$

This relation is symmetric because the condition is unchanged when $a$ and $b$ are swapped, and it contains $R$. Every symmetric relation containing $R$ must contain $R^{-1}$ as well as $R$, so it must contain this union. The relation is not universal: for example, $(2, 3)$ is in neither $R$ nor $R^{-1}$.
