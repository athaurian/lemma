---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q166"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 16
question_label: "16"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 306)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

16. a) Show that the positive integers less than 11, except 1 and 10, can be split into pairs of integers such that each pair consists of integers that are inverses of each other modulo 11.

b) Use part (a) to show that $10! \equiv -1 \pmod{11}$.

## Hint

In each pair the product is 1 modulo 11, so the whole product collapses.

## Solution

a) The pairs are
$$(2, 6),\ (3, 4),\ (5, 9),\ (7, 8),$$
since $2 \cdot 6 = 12 \equiv 1$, $3 \cdot 4 = 12 \equiv 1$, $5 \cdot 9 = 45 \equiv 1$, $7 \cdot 8 = 56 \equiv 1 \pmod{11}$.

b) $10! = 1 \cdot 2 \cdot 3 \cdots 10 = 1 \cdot 10 \cdot (2 \cdot 6)(3 \cdot 4)(5 \cdot 9)(7 \cdot 8) \equiv 1 \cdot 10 \cdot 1^4 = 10 \equiv -1 \pmod{11}$.
