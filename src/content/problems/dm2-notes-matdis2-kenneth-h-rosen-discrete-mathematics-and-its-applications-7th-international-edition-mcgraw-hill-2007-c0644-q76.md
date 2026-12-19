---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q76"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 76
question_label: "Supp. #9"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 656 / book p. 635)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

9. Let $R_1$ and $R_2$ be symmetric relations. Is $R_1 \cap R_2$ also symmetric? Is $R_1 \cup R_2$ also symmetric?

## Hint

A relation is symmetric when it contains the reverse of each of its pairs. Check where a pair in the intersection or union can come from.

## Solution

Yes to both. If $(a, b) \in R_1 \cap R_2$, then $(a, b)$ is in both relations, so $(b, a)$ is in both and hence in $R_1 \cap R_2$. If $(a, b) \in R_1 \cup R_2$, then it lies in one of them, say $R_1$, so $(b, a) \in R_1 \subseteq R_1 \cup R_2$.
