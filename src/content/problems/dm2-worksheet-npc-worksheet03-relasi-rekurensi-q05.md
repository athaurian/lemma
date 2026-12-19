---
id: "dm2-worksheet-npc-worksheet03-relasi-rekurensi-q05"
course: "dm2"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 03 - Matematika Diskrit 2: Teknik Berhitung Lanjut (Relasi Rekurensi)"
paper_slug: "dm2-worksheet-npc-worksheet03-relasi-rekurensi"
question_number: 5
question_label: "5"
points: null
language: "id"
topics:
  - "advanced-counting"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/02 - Teknik Berhitung Lanjut/Worksheet03 - Relasi Rekurensi.pdf (p. 4)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The worksheet header prints 2018/2019 Term 1, which is the odd semester. The worksheet prints no point weights, and points is null."
  - "The Derajat column is read as the order of the recurrence. For the nonlinear rows, the constant-coefficient label refers to the multipliers as written."
  - "The source has no answer key, and the classification is self-derived."
---

## Problem

Klasifikasikan setiap relasi rekurensi berikut ini!

| Persamaan | Linear/Non Linear | Homogen/Non Homogen | Koefisien Konstan/Non Konstan | Derajat |
| --- | --- | --- | --- | --- |
| a. $x_n - x_{n-1} - x_{n-3} = 0$ | | | | |
| b. $x_n - n^2 = 2nx_{n-1} + x_{n-2}$ | | | | |
| c. $2x_n = x_{n-1}^2 + x_{n-2}$ | | | | |
| d. $x_n = 3^{2n} + 10x_{n-1}$ | | | | |
| e. $x_n = x_{n-1}^3/n$ | | | | |
| f. $x_n = x_{n-2} + n^2 + 3$ | | | | |

## Hint

Rewrite each relation in the form $x_n = \dots$ first. Then test whether every term is first power in the sequence, whether a term depends only on $n$, whether the multipliers depend on $n$, and what the largest index gap is.

## Solution

Recall the classification:

- linear: every occurrence of the sequence is to the first power, with no products or powers of unknown terms
- homogeneous: no term depends on $n$ alone (every term contains at least one $x_{n-k}$)
- constant coefficients: the multipliers of the sequence terms do not depend on $n$
- derajat (order): the largest gap $k$ in $x_{n-k}$ that appears

The completed table is:

| Persamaan | Linear/Non Linear | Homogen/Non Homogen | Koefisien Konstan/Non Konstan | Derajat |
| --- | --- | --- | --- | --- |
| a. $x_n - x_{n-1} - x_{n-3} = 0$ | Linear | Homogen | Konstan | 3 |
| b. $x_n - n^2 = 2nx_{n-1} + x_{n-2}$ | Linear | Non Homogen | Non Konstan | 2 |
| c. $2x_n = x_{n-1}^2 + x_{n-2}$ | Non Linear | Homogen | Konstan | 2 |
| d. $x_n = 3^{2n} + 10x_{n-1}$ | Linear | Non Homogen | Konstan | 1 |
| e. $x_n = x_{n-1}^3/n$ | Non Linear | Homogen | Non Konstan | 1 |
| f. $x_n = x_{n-2} + n^2 + 3$ | Linear | Non Homogen | Konstan | 2 |

Row by row:

a. All terms are first power, no $n$-only term appears, all multipliers are $1$, and the largest gap is $n - (n-3) = 3$. The missing $x_{n-2}$ does not lower the order.

b. Rewrite $x_n = 2nx_{n-1} + x_{n-2} + n^2$. The $n^2$ term makes it non-homogeneous, and the multiplier $2n$ depends on $n$. The largest gap is 2.

c. The term $x_{n-1}^2$ is a square, so the relation is non-linear. Every term contains the sequence, and the multipliers $2, 1, 1$ are constants. For non-linear relations the coefficient label only refers to those written multipliers, since the nonlinear factor itself depends on $n$. The largest gap is 2.

d. Rewrite $x_n = 10x_{n-1} + 3^{2n}$. The term $3^{2n} = 9^n$ is a function of $n$ alone, so the relation is non-homogeneous, the multiplier $10$ is constant, and the gap is 1.

e. The cube $x_{n-1}^3$ makes it non-linear. No $n$-only term appears, and the divisor $n$ depends on $n$. The gap is 1.

f. Rewrite $x_n = x_{n-2} + n^2 + 3$. The $n^2 + 3$ term makes it non-homogeneous, the multipliers are constant, and the gap is 2.