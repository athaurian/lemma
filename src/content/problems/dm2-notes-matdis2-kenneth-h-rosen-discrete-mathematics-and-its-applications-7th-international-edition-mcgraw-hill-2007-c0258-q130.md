---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q130"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 29
question_label: "29"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q130.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

29. Find $\gcd(92928, 123552)$ and $\operatorname{lcm}(92928, 123552)$, and verify that $\gcd(92928, 123552) \cdot \operatorname{lcm}(92928, 123552) = 92928 \cdot 123552$. [Hint: First find the prime factorizations of 92928 and 123552.]

## Hint

$92928 = 2^8 \cdot 3 \cdot 11^2$ and $123552 = 2^5 \cdot 3^3 \cdot 11 \cdot 13$.

## Solution

$92928 = 2^8 \cdot 3 \cdot 11^2$ and $123552 = 2^5 \cdot 3^3 \cdot 11 \cdot 13$, hence
$$\gcd(92928, 123552) = 2^5 \cdot 3 \cdot 11 = 1056,$$
$$\operatorname{lcm}(92928, 123552) = 2^8 \cdot 3^3 \cdot 11^2 \cdot 13 = 10{,}872{,}576.$$
Then $1056 \cdot 10872576 = 11{,}481{,}440{,}256 = 92928 \cdot 123552$.
