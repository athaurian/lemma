---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q190"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 40
question_label: "40"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

40. Show with the help of Fermat's little theorem that if $n$ is a positive integer, then 42 divides $n^7 - n$.

## Hint

Show that 2, 3, and 7 each divide $n^7 - n$, then use that they are pairwise relatively prime.

## Solution

Modulo 7: by Fermat, $n^7 \equiv n \pmod 7$, hence $7 \mid (n^7 - n)$.

Modulo 2: $n^7 - n = n(n^6 - 1)$ is a product of two numbers of the same parity, hence even, so $2 \mid (n^7 - n)$.

Modulo 3: by Fermat, $n^3 \equiv n \pmod 3$, hence $n^7 = (n^3)^2 \cdot n \equiv n^2 \cdot n = n^3 \equiv n \pmod 3$, so $3 \mid (n^7 - n)$.

Since $2$, $3$, $7$ are pairwise relatively prime and each divides $n^7 - n$, their product $42 = 2 \cdot 3 \cdot 7$ divides $n^7 - n$.
