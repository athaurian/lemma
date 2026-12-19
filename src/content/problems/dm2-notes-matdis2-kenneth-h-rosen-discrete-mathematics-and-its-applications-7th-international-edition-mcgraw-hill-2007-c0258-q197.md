---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q197"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 47
question_label: "47"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q197.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

47. Show that 2821 is a Carmichael number.

## Hint

$2821 = 7 \cdot 13 \cdot 31$, and $p - 1$ divides 2820 for each prime factor $p$.

## Solution

$2821 = 7 \cdot 13 \cdot 31$ is composite. For $p = 7, 13, 31$, the numbers $p - 1 = 6, 12, 30$ all divide $2820$ (quotients $470$, $235$, $94$). If $\gcd(a, 2821) = 1$, then Fermat gives $a^{2820} \equiv 1 \pmod p$ for each of the three primes, hence $a^{2820} \equiv 1 \pmod{2821}$ by the Chinese remainder theorem. Therefore 2821 is a Carmichael number.
