---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q192"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 42
question_label: "42"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q192.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

42. Use Exercise 41 to determine whether $M_{13} = 2^{13} - 1 = 8191$ and $M_{23} = 2^{23} - 1 = 8,388,607$ are prime.

## Hint

Every prime divisor is $2 \cdot 13 \cdot k + 1$ (respectively $2 \cdot 23 \cdot k + 1$), and it suffices to test divisors up to the square root.

## Solution

$M_{13} = 8191$: any prime divisor is of the form $26k + 1$, and $\sqrt{8191} \approx 90.5$, so only $27, 53, 79$ need testing (odd values of $26k+1$). None divides 8191, hence $M_{13}$ is prime.

$M_{23} = 8388607$: any prime divisor is of the form $46k + 1$, and $\sqrt{8388607} \approx 2896$. Testing from the smallest, $47 = 46 \cdot 1 + 1$ divides:
$$8388607 = 47 \cdot 178481,$$
hence $M_{23}$ is composite.
