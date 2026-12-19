---
id: "dm2-uts-reg-uts-q06"
course: "dm2"
academic_year: "2022/2023"
term: "Even"
assessment_type: "uts"
assessment_title: "UTS Matematika Diskret 2 (Semester Genap 2022/2023)"
paper_slug: "dm2-uts-reg-uts"
question_number: 6
question_label: "6"
points: 10
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-uts-reg-uts-q06.py"
source_files:
  - "previous-years/ik-22/semester-2/Matematika Diskrit 2/[Reg] UTS.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE UTS attempt review (Moodle), Question 6 partially correct (5.45/10.00)."
  - "The source PDF draws formulas as vector outlines without a text layer. Formulas were transcribed from 300-DPI page renders."
  - "Academic year and term are from the course breadcrumb (REG - Genap 2022/2023)."
  - "The review fills each box with the submitted attempt value and a check or cross mark. The Problem keeps the template with blanks, and the Solution gives the correct fills derived from the algorithm."
---

## Problem

Hitunglah $13^{52} \bmod 49$ menggunakan algoritma pemangkatan modular dengan melengkapi proses eksekusi algoritma tersebut di bawah ini.

Pertama, andaikan $b = 13$ adalah *basis*, $n = 52$ adalah *eksponen*, dan $m = 49$ adalah *modulus*. Lalu, variabel $x$ di akhir akan menyimpan hasil perhitungan dari $13^{52} \bmod 49$.

**Inisialisasi:** Eksponen $n$ bernilai $\ldots$ dengan representasi biner $\ldots$. Lalu, nilai awal variable $x = $ $\ldots$ dan $power = 13 \bmod 49 = $ $\ldots$.

**Iterasi $i = 0$:** Bit ke-0 (dari kanan) dari $n$ adalah $\ldots$. Maka, $x = $ $\ldots$ dan $power = $ $\ldots$.

**Iterasi $i = 1$:** Bit ke-1 (dari kanan) dari $n$ adalah $\ldots$. Maka, $x = $ $\ldots$ dan $power = $ $\ldots$

**Iterasi $i = 2$:** Bit ke-2 (dari kanan) dari $n$ adalah $\ldots$. Maka, $x = $ $\ldots$ dan $power = $ $\ldots$.

**Iterasi $i = 3$:** Bit ke-3 (dari kanan) dari $n$ adalah $\ldots$. Maka, $x = $ $\ldots$ dan $power = $ $\ldots$.

**Iterasi $i = 4$:** Bit ke-4 (dari kanan) dari $n$ adalah $\ldots$. Maka, $x = $ $\ldots$ dan $power = $ $\ldots$.

**Iterasi $i = 5$:** Bit ke-5 (dari kanan) dari $n$ adalah $\ldots$. Maka, $x = $ $\ldots$.

**Dengan demikian,** $13^{52} \bmod 49 = $ $\ldots$.

## Hint

Write $n = 52$ in binary and scan the bits from the least significant one. Keep $x$, the accumulated result, and $power$, the current square of the base modulo $m$. When a bit is 1, multiply $x$ by $power$ modulo $m$, then square $power$ modulo $m$ on every step.

## Solution

The exponent is $52 = 32 + 16 + 4 = (110100)_2$, so the bits from the right are $0, 0, 1, 0, 1, 1$. Initialize $x = 1$ and $power = 13 \bmod 49 = 13$. In iteration $i$, if bit $i$ is 1 then $x \leftarrow x \cdot power \bmod 49$, and afterwards $power \leftarrow power^2 \bmod 49$:

| $i$ | bit | $x$ after | $power$ after |
| --- | --- | --- | --- |
| 0 | 0 | 1 | 22 |
| 1 | 0 | 1 | 43 |
| 2 | 1 | 43 | 36 |
| 3 | 0 | 43 | 22 |
| 4 | 1 | 15 | 43 |
| 5 | 1 | 8 | 36 |

The last squaring is not displayed in the template. The final value is $x = 8$, so $13^{52} \bmod 49 = 8$.

For a spot check, $13^4 = 28561 = 49 \cdot 582 + 43$, and $43 \cdot 43 \equiv 36$, $36^2 \equiv 22$, $22^2 \equiv 43 \pmod{49}$, consistent with the table.
