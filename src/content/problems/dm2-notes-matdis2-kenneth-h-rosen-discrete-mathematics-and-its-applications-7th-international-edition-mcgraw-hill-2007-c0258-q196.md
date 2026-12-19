---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q196"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 46
question_label: "46"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q196.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

46. Show that 1729 is a Carmichael number.

## Hint

$1729 = 7 \cdot 13 \cdot 19$, and $p - 1$ divides 1728 for each prime factor $p$.

## Solution

$1729 = 7 \cdot 13 \cdot 19$ is composite. Let $a$ be relatively prime to 1729. Since $p - 1 \mid 1728$ for each prime factor ($6 \mid 1728$, $12 \mid 1728$, $18 \mid 1728$), Fermat's little theorem gives
$$a^{1728} \equiv 1 \pmod p$$
for $p = 7, 13, 19$. The three primes are pairwise relatively prime, hence $a^{1728} \equiv 1 \pmod{1729}$. Since this holds for every $a$ relatively prime to 1729, it is a Carmichael number.
