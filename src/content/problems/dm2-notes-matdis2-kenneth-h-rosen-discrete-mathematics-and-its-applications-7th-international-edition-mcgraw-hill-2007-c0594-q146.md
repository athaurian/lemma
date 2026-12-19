---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q146"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 146
question_label: "Exercise 19"
points: null
language: "en"
topics:
  - "relations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation on the set $\{1, 2, 3, 4, 5\}$ containing the ordered pairs $(1, 3)$, $(2, 4)$, $(3, 1)$, $(3, 5)$, $(4, 3)$, $(5, 1)$, $(5, 2)$, and $(5, 4)$. Find a) $R^2$. b) $R^3$. c) $R^4$. d) $R^5$. e) $R^6$. f) $R^{*}$.

## Hint

A pair $(x, y)$ belongs to $R^k$ exactly when there is a path of $k$ edges from $x$ to $y$, so build each power by composing the previous one with $R$.

## Solution

By definition, $R^2 = R \circ R$ consists of the pairs $(x, z)$ for which $R$ contains $(x, y)$ and $(y, z)$ for some $y$. For example, $(1, 3) \in R$ and $(3, 5) \in R$ give $(1, 5) \in R^2$, while $(5, 2) \in R$ with $(2, 4) \in R$ gives $(5, 4) \in R^2$. Composing repeatedly gives

$$R^2 = \{(1, 1), (1, 5), (2, 3), (3, 1), (3, 2), (3, 3), (3, 4), (4, 1), (4, 5), (5, 3), (5, 4)\},$$
$$R^3 = \{(1, 1), (1, 2), (1, 3), (1, 4), (2, 1), (2, 5), (3, 1), (3, 3), (3, 4), (3, 5), (4, 1), (4, 2), (4, 3), (4, 4), (5, 1), (5, 3), (5, 5)\},$$
$$R^4 = \{(1, 1), (1, 3), (1, 4), (1, 5), (2, 1), (2, 2), (2, 3), (2, 4), (3, 1), (3, 2), (3, 3), (3, 4), (3, 5), (4, 1), (4, 3), (4, 4), (4, 5), (5, 1), (5, 2), (5, 3), (5, 4), (5, 5)\},$$
$$R^5 = \{(1, 1), (1, 2), (1, 3), (1, 4), (1, 5), (2, 1), (2, 3), (2, 4), (2, 5), (3, 1), (3, 2), (3, 3), (3, 4), (3, 5), (4, 1), (4, 2), (4, 3), (4, 4), (4, 5), (5, 1), (5, 2), (5, 3), (5, 4), (5, 5)\},$$
$$R^6 = \{1, 2, 3, 4, 5\} \times \{1, 2, 3, 4, 5\}.$$

The sixth power is universal, and then all later powers are universal too. A path in a set with five elements needs at most five edges, so $R^{*} = R \cup R^2 \cup R^3 \cup R^4 \cup R^5$. This union is the universal relation (the only pair missing from $R^5$ is $(2, 2)$, which belongs to $R^4$). Therefore

$$R^{*} = \{1, 2, 3, 4, 5\} \times \{1, 2, 3, 4, 5\}.$$
