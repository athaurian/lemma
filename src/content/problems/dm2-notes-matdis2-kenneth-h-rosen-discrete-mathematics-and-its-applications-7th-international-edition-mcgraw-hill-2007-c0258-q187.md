---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q187"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 37
question_label: "37"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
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

37. a) Show that $2^{340} \equiv 1 \pmod{11}$ by Fermat's little theorem and noting that $2^{340} = (2^{10})^{34}$.

b) Show that $2^{340} \equiv 1 \pmod{31}$ using the fact that $2^{340} = (2^5)^{68} = 32^{68}$.

c) Conclude from parts (a) and (b) that $2^{340} \equiv 1 \pmod{341}$.

## Hint

$341 = 11 \cdot 31$ and $\gcd(11, 31) = 1$.

## Solution

a) By Fermat, $2^{10} \equiv 1 \pmod{11}$, hence $2^{340} = (2^{10})^{34} \equiv 1 \pmod{11}$.

b) $2^5 = 32 \equiv 1 \pmod{31}$, hence $2^{340} = (2^5)^{68} \equiv 1 \pmod{31}$.

c) Since 11 and 31 are relatively prime and both divide $2^{340} - 1$, their product $341 = 11 \cdot 31$ divides $2^{340} - 1$, hence $2^{340} \equiv 1 \pmod{341}$. Since $341$ is composite, this shows that the converse of Fermat's little theorem fails.
