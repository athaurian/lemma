---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q151"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 151
question_label: "Exercise 24"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 628 / book p. 607)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Suppose that the relation $R$ is irreflexive. Is the relation $R^2$ necessarily irreflexive?

## Hint

A loop in $R^2$ comes from a two-step cycle in $R$.

## Solution

No. Let $A = \{1, 2\}$ and $R = \{(1, 2), (2, 1)\}$. The relation $R$ is irreflexive, since neither $(1, 1)$ nor $(2, 2)$ belongs to it. But $R^2$ contains $(1, 1)$ (the path $1 \to 2 \to 1$) and $(2, 2)$ (the path $2 \to 1 \to 2$), so $R^2$ is not irreflexive. In general, $(a, a) \in R^2$ exactly when there is a $b$ with $(a, b) \in R$ and $(b, a) \in R$, that is, when $a$ lies on a two-step cycle.
