---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q149"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 149
question_label: "Exercise 22"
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

Suppose that the relation $R$ is reflexive. Show that $R^{*}$ is reflexive.

## Hint

The transitive closure contains $R$.

## Solution

By definition $R^{*} = \bigcup_{k \ge 1} R^k$, which contains $R = R^1$. Since $R$ is reflexive, $(a, a) \in R$ for every $a$ in the underlying set, which gives $(a, a) \in R^{*}$. This shows that $R^{*}$ is reflexive.
