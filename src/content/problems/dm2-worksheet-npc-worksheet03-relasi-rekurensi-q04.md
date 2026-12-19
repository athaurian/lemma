---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q04"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 4
question_label: "4"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-worksheet-npc-worksheet03-relasi-rekurensi-q04.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, so points is null."
  - "The printed example 00 does not satisfy the printed rule, since it has zero odd digits. The solution follows the printed rule and notes the discrepancy."
  - "The state recurrences and the closed form were checked by brute force for lengths up to 5."
---

## Problem

Sebuah sistem komputer menganggap decimal string sebagai codeword yang valid jika banyaknya angka genap pada string adalah genap dan banyaknya angka ganjil pada string adalah ganjil.

Sebagai contoh: 9, 00, dan 12345 adalah codeword yang valid, sedangkan 11 dan 23579 tidak valid.

Temukan relasi rekurensi yang memodelkan jumlah codeword berbeda dengan panjang n.

## Hint

Track the parity of the count of even digits and the parity of the count of odd digits as separate states. Appending one digit flips exactly one of the two parities.

## Solution

A decimal digit is even ($0, 2, 4, 6, 8$) or odd ($1, 3, 5, 7, 9$), five of each. Let

- $a_n$ = number of length-$n$ strings with an even number of even digits and an odd number of odd digits (the valid codewords).
- $b_n$ = number with an even number of even digits and an even number of odd digits.
- $c_n$ = number with an odd number of even digits and an odd number of odd digits.
- $d_n$ = number with an odd number of even digits and an even number of odd digits.

Appending an even digit flips the even parity, and appending an odd digit flips the odd parity, with 5 choices each time. Hence
$$a_n = 5c_{n-1} + 5b_{n-1}, \qquad b_n = 5d_{n-1} + 5a_{n-1},$$
$$c_n = 5a_{n-1} + 5d_{n-1}, \qquad d_n = 5b_{n-1} + 5c_{n-1}.$$
Starting from the empty string ($b_0 = 1$, all others 0), the symmetry $c_n = b_n$ and $d_n = a_n$ applies for $n \ge 1$, so for $n \ge 2$
$$a_n = 10b_{n-1}, \qquad b_n = 10a_{n-1}.$$
With $a_1 = 5$ (one odd digit) and $b_1 = 0$, eliminating $b$ gives
$$a_n = 100a_{n-2}, \qquad a_0 = 0, \quad a_1 = 5,$$
whose solution is
$$a_n = \begin{cases} 5^n \cdot 2^{n-1}, & n \text{ odd}, \\ 0, & n \text{ even}. \end{cases}$$

Note on the printed example: under the stated rule, 00 is not valid, because it has zero odd digits and zero is even. The other examples fit the rule (9 and 12345 are valid, 11 and 23579 are not). The solution follows the printed rule.