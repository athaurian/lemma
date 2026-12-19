---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q203"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.4 Exercises (Solving Congruences)"
paper_slug: "rosen-dm-7e-s4.4"
question_number: 53
question_label: "53"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q203.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 307)"
rubric_files: []
references:
  - kind: example
    label: "Example 8"
    source: "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf"
    page: 301
    excerpt: "To find the sum, that is, the integer represented by $(65, 2, 51, 10)$, we need to solve the system of congruences $x \\equiv 65 \\pmod{99}$, $x \\equiv 2 \\pmod{98}$, $x \\equiv 51 \\pmod{97}$, $x \\equiv 10 \\pmod{95}$."
has_diagram: false
has_illegible: false
---

## Problem

53. Solve the system of congruences that arises in Example 8.

## Hint

The system is $x \equiv 65 \pmod{99}$, $x \equiv 2 \pmod{98}$, $x \equiv 51 \pmod{97}$, $x \equiv 10 \pmod{95}$. Combine the congruences two at a time.

## Solution

Combine the first two. From $x = 65 + 99k$ and $x \equiv 2 \pmod{98}$: since $99 \equiv 1 \pmod{98}$, we need $65 + k \equiv 2$, hence $k \equiv -63 \equiv 35 \pmod{98}$. Therefore
$$x \equiv 65 + 99 \cdot 35 = 3530 \pmod{9702}.$$

Combine with $x \equiv 51 \pmod{97}$. Write $x = 3530 + 9702t$. Modulo 97, $3530 \equiv 38$ and $9702 \equiv 2$, hence $38 + 2t \equiv 51$, so $2t \equiv 13$. The inverse of 2 modulo 97 is 49, hence $t \equiv 637 \equiv 55 \pmod{97}$ and
$$x \equiv 3530 + 9702 \cdot 55 = 537140 \pmod{941094}.$$

Combine with $x \equiv 10 \pmod{95}$. Write $x = 537140 + 941094u$. Modulo 95, $537140 \equiv 10$ and $941094 \equiv 24$, hence $10 + 24u \equiv 10$, that is, $24u \equiv 0 \pmod{95}$. Since $\gcd(24, 95) = 1$, $u \equiv 0 \pmod{95}$. Therefore
$$x \equiv 537140 \pmod{941094 \cdot 95 = 89403930},$$
the unique nonnegative solution below 89,403,930, in agreement with Example 8.
