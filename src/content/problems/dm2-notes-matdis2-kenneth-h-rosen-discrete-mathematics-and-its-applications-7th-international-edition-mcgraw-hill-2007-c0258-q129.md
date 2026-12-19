---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q129"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 28
question_label: "28"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q129.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

28. Find $\gcd(1000, 625)$ and $\operatorname{lcm}(1000, 625)$ and verify that $\gcd(1000, 625) \cdot \operatorname{lcm}(1000, 625) = 1000 \cdot 625$.

## Hint

Factor: $1000 = 2^3 \cdot 5^3$ and $625 = 5^4$.

## Solution

$1000 = 2^3 \cdot 5^3$ and $625 = 5^4$, hence
$$\gcd(1000, 625) = 5^3 = 125, \qquad \operatorname{lcm}(1000, 625) = 2^3 \cdot 5^4 = 5000.$$
Then $125 \cdot 5000 = 625000 = 1000 \cdot 625$, as claimed.
