---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q162"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 162
question_label: "Exercise 35"
points: null
language: "en"
topics:
  - "relations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Show that the closure with respect to the property $P$ of the relation $R = \{(0, 0), (0, 1), (1, 1), (2, 2)\}$ on the set $\{0, 1, 2\}$ does not exist if $P$ is the property

a) “is not reflexive.”

b) “has an odd number of elements.”

## Hint

A closure must be the smallest relation with $P$ containing $R$, so check whether the family of such relations has a least element.

## Solution

a) $P$ is “is not reflexive”. The relation $R$ contains $(0, 0)$, $(1, 1)$ and $(2, 2)$, that is, the full diagonal of $\{0, 1, 2\}$, so every relation containing $R$ is reflexive. No relation with property $P$ contains $R$, the family of candidates is empty, and there is no smallest relation with $P$ containing $R$.

b) $P$ is “has an odd number of elements”. The relation $R$ has $4$ elements. Suppose a closure $C$ existed. Every relation $S$ with property $P$ and $R \subseteq S$ would satisfy $C \subseteq S$. For any pair $e \notin R$ there is a pair $f \notin R$ with $f \neq e$ (the set $\{0, 1, 2\} \times \{0, 1, 2\}$ has $9$ pairs and $R$ has $4$), and $R \cup \{f\}$ has $5$ elements, is odd, contains $R$, and does not contain $e$. Hence $C$ contains no pair outside $R$, so $C \subseteq R$, and since $C$ contains $R$ we get $C = R$. But $R$ has an even number of elements, contradicting the assumption that $C$ has property $P$. Therefore no closure exists.
