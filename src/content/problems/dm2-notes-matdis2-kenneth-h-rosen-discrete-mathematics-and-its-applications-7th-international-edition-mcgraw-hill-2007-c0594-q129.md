---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q129"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.4 Closures of Relations - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 129
question_label: "Exercise 2"
points: null
language: "en"
topics:
  - "relations"
difficulty: 1
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 627 / book p. 606)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R$ be the relation $\{(a, b) \mid a \neq b\}$ on the set of integers. What is the reflexive closure of $R$?

## Hint

A relation on the integers is reflexive when it contains every pair $(a, a)$.

## Solution

The reflexive closure is

$$R \cup \{(a, a) \mid a \in \mathbb{Z}\} = \{(a, b) \mid a \neq b\} \cup \{(a, b) \mid a = b\} = \{(a, b) \mid a, b \in \mathbb{Z}\} = \mathbb{Z} \times \mathbb{Z}.$$

Every ordered pair of integers either has different entries or equal entries, so the union is the universal relation. It is reflexive because it contains every $(a, a)$, and it is the smallest reflexive relation containing $R$ because reflexivity alone forces all the diagonal pairs.
