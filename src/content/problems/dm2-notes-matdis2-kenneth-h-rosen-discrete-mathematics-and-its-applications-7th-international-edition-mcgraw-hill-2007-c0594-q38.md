---
id: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q38
course: dm2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises
paper_slug: dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594
question_number: 38
question_label: Exercise 38
points: null
language: en
topics:
- relations
difficulty: 2
question_format: open
verification: self-derived
source_files:
- npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)
rubric_files: []
has_diagram: false
has_illegible: false
references:
- kind: example
  label: Example 21 (Section 9.1)
  source: npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf
  page: 601
  excerpt: Let $R$ be the relation on the set of all people such that $(a,b) \in R$ if person $a$ is a parent of person $b$.
duplicate_of: null
also_appeared_in:
- dm1-notes-rosen-discrete-math-8e-c0622-q40
---

## Problem

Let $R$ be the parent relation on the set of all people (see Example 21). When is an ordered pair in the relation $R^3$?

## Hint

$R^2 = R \circ R$, so $(a,b) \in R^3$ means there is a chain of three parent links from $a$ to $b$.

## Solution

$(a,b) \in R^3$ iff there exist people $x, y$ with $a$ a parent of $x$, $x$ a parent of $y$, and $y$ a parent of $b$.

In family terms: $R^2$ is the grandparent relation, so $R^3$ is the great-grandparent relation. That is, $(a,b) \in R^3$ exactly when $a$ is a great-grandparent of $b$.