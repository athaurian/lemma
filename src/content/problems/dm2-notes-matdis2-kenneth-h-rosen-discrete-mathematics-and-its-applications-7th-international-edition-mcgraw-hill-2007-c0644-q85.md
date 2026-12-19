---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0644-q85"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition (pp. 644-661)"
paper_slug: "dm2-rosen-7e-c0644"
question_number: 85
question_label: "Supp. #18"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 657 / book p. 636)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

18. Show that the symmetric closure of the union of two relations is the union of their symmetric closures.

## Hint

The symmetric closure of $T$ is $T \cup T^{-1}$, and the inverse of a union is the union of the inverses.

## Solution

$$s(R_1 \cup R_2) = (R_1 \cup R_2) \cup (R_1 \cup R_2)^{-1} = R_1 \cup R_2 \cup R_1^{-1} \cup R_2^{-1} = (R_1 \cup R_1^{-1}) \cup (R_2 \cup R_2^{-1}) = s(R_1) \cup s(R_2).$$
