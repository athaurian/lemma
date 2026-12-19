---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q28"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 28
question_label: "Exercise 28"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation on the set of all states in the United States consisting of pairs $(a,b)$ where state $a$ borders state $b$. Find

a) $R^{-1}$.
b) $\overline{R}$.

## Hint

Bordering is mutual: if $a$ borders $b$, then $b$ borders $a$.

## Solution

a) $R^{-1} = \{(a,b) \mid (b,a) \in R\}$ is the set of pairs $(a,b)$ where $b$ borders $a$. Because bordering is symmetric, this is exactly $R$ itself: $R^{-1} = R$.

b) $\overline{R} = \{(a,b) \mid a \text{ does not border } b\}$, which includes $(a,a)$ for every state $a$, since no state borders itself.