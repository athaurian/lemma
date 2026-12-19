---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594-q40"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 9.1 Relations and Their Properties - Exercises"
paper_slug: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0594"
question_number: 40
question_label: "Exercise 40"
points: null
language: "en"
topics:
  - "relations"
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (PDF p. 603 / book p. 582)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $R_1$ and $R_2$ be the "divides" and "is a multiple of" relations on the set of all positive integers, respectively. That is, $R_1 = \{(a,b) \mid a \text{ divides } b\}$ and $R_2 = \{(a,b) \mid a \text{ is a multiple of } b\}$. Find

a) $R_1 \cup R_2$.
b) $R_1 \cap R_2$.
c) $R_1 - R_2$.
d) $R_2 - R_1$.
e) $R_1 \oplus R_2$.

## Hint

On positive integers, $a \mid b$ and $b \mid a$ together force $a = b$.

## Solution

Note $R_2 = \{(a,b) \mid b \text{ divides } a\} = R_1^{-1}$.

a) $R_1 \cup R_2 = \{(a,b) \mid a \text{ divides } b \text{ or } b \text{ divides } a\}$.
b) $R_1 \cap R_2 = \{(a,b) \mid a = b\}$, because mutual divisibility forces equality.
c) $R_1 - R_2 = \{(a,b) \mid a \text{ divides } b \text{ and } a \ne b\}$, the proper-divisor relation.
d) $R_2 - R_1 = \{(a,b) \mid b \text{ divides } a \text{ and } a \ne b\}$.
e) $R_1 \oplus R_2 = \{(a,b) \mid a \ne b \text{ and exactly one of } a \mid b,\, b \mid a \text{ holds}\}$.