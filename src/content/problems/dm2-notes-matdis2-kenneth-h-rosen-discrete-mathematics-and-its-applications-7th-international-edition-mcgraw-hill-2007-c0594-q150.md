---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q150"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 150
question_label: "Exercise 23"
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

Suppose that the relation $R$ is symmetric. Show that $R^{*}$ is symmetric.

## Hint

Show that every power $R^k$ is symmetric, then use that a union of symmetric relations is symmetric.

## Solution

If $R$ is symmetric, then $R^{-1} = R$. For every $k \ge 1$ we have $(R^k)^{-1} = (R^{-1})^k = R^k$, so each power $R^k$ is symmetric. The first equality follows from $(R \circ S)^{-1} = S^{-1} \circ R^{-1}$ by induction on $k$:

$$(R^{k+1})^{-1} = (R^k \circ R)^{-1} = R^{-1} \circ (R^k)^{-1} = R \circ R^k = R^{k+1}.$$

Because $R^{*} = \bigcup_{k \ge 1} R^k$, any $(a, b) \in R^{*}$ lies in $R^k$ for at least one $k$, and symmetry of $R^k$ gives $(b, a) \in R^k \subseteq R^{*}$. Therefore $R^{*}$ is symmetric.
