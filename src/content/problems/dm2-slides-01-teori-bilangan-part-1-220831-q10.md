---
id: "dm2-slides-01-teori-bilangan-part-1-220831-q10"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 1)"
paper_slug: "dm2-slides-01-teori-bilangan-part-1-220831"
question_number: 10
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-1-220831-q10.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 48)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 52)"
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 1) 220831.pdf (p. 53)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220831."
---

## Problem

Cobalah hitung: $3^{644} \bmod 645 = ?$

## Hint

Write $644$ in binary and apply square-and-multiply, reducing modulo $645$ after every multiplication.

## Solution

$644 = 512 + 128 + 4 = (1010000100)_2$, with $b = 3$, $n = 644$ and $m = 645$. The modular exponentiation algorithm processes the bits from least significant to most significant:

| $i$ | $a_i$ | $x$ | calculate power | power |
| --- | --- | --- | --- | --- |
| 0 | 0 | 1 | $3^2 \bmod 645 = 9 \bmod 645 = 9$ | 9 |
| 1 | 0 | 1 | $9^2 \bmod 645 = 81 \bmod 645 = 81$ | 81 |
| 2 | 1 | $1 \cdot 81 \bmod 645 = 81$ | $81^2 \bmod 645 = 6{,}561 \bmod 645 = 111$ | 111 |
| 3 | 0 | 81 | $111^2 \bmod 645 = 12{,}321 \bmod 645 = 66$ | 66 |
| 4 | 0 | 81 | $66^2 \bmod 645 = 4{,}356 \bmod 645 = 486$ | 486 |
| 5 | 0 | 81 | $486^2 \bmod 645 = 236{,}196 \bmod 645 = 126$ | 126 |
| 6 | 0 | 81 | $126^2 \bmod 645 = 15{,}876 \bmod 645 = 396$ | 396 |
| 7 | 1 | $81 \cdot 396 \bmod 645 = 471$ | $396^2 \bmod 645 = 156{,}816 \bmod 645 = 81$ | 81 |
| 8 | 0 | 471 | $81^2 \bmod 645 = 6{,}561 \bmod 645 = 111$ | 111 |
| 9 | 1 | $471 \cdot 111 \bmod 645 = 36$ | STOP | STOP |

Therefore $3^{644} \bmod 645 = 36$.