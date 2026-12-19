---
id: "dm2-preclass-quiz-08-q02"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 08 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-08"
question_number: 2
question_label: "2"
points: 20
language: "id"
topics:
  - "relations"
  - "number-theory"
difficulty: 2
question_format: "short-answer"
correct_choice:
  - "24"
  - "5"
  - "{2,7,17}"
  - "{11}"
  - "{19,29}"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 08_ Attempt review.pdf (pp. 2-3)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 2 correct (20.00/20.00)."
  - "Mixed question: two numeric fill-ins followed by three multi-select groups for the classes [2], [11] and [19]. correct_choice lists the two numbers and then the members of each class in reading order."
  - "The source PDF draws the formulas as vector outlines. The statements were read from 300 DPI region renders and cross-checked against the tagged PDF's MathJax alt text."
  - "The attempt entries were replaced by [Blank] placeholders and by plain option rows in the Problem section, and the official values are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diketahui himpunan $A = \{x \mid x \text{ adalah bilangan prima} < 30\}$. Relasi $R = \{(x,y) \in A \times A \mid 5 \text{ habis membagi } (x-y)\}$ adalah relasi ekuivalen pada $A$.

Berapa kardinalitas relasi $R$? [Blank]

Berapa banyak partisi yang dibentuk oleh relasi $R$? [Blank]

Pilih semua anggota kelas ekuivalen $[2]$.

☐ 2 ☐ 3 ☐ 5 ☐ 7 ☐ 11 ☐ 13 ☐ 17 ☐ 19 ☐ 23 ☐ 29

Pilih semua anggota kelas ekuivalen $[11]$.

☐ 2 ☐ 3 ☐ 5 ☐ 7 ☐ 11 ☐ 13 ☐ 17 ☐ 19 ☐ 23 ☐ 29

Pilih semua anggota kelas ekuivalen $[19]$.

☐ 2 ☐ 3 ☐ 5 ☐ 7 ☐ 11 ☐ 13 ☐ 17 ☐ 19 ☐ 23 ☐ 29

## Hint

List the primes below 30 first. Two elements are related exactly when their difference is divisible by 5, so the equivalence classes are the residue classes modulo 5 among those primes.

## Solution

The primes below 30 are $A = \{2, 3, 5, 7, 11, 13, 17, 19, 23, 29\}$, so $A$ has 10 elements.

Since $5 \mid (x-y)$ exactly when $x \equiv y \pmod 5$, the relation $R$ groups the primes by their residue modulo 5:

| Residue | Class | Size |
| --- | --- | --- |
| 0 | $\{5\}$ | 1 |
| 1 | $\{11\}$ | 1 |
| 2 | $\{2, 7, 17\}$ | 3 |
| 3 | $\{3, 13, 23\}$ | 3 |
| 4 | $\{19, 29\}$ | 2 |

Five residue classes give five partitions. A class of size $n$ contributes $n^2$ pairs to $R$, so

$$|R| = 1^2 + 1^2 + 3^2 + 3^2 + 2^2 = 1 + 1 + 9 + 9 + 4 = 24.$$

In particular $[2] = \{2, 7, 17\}$, $[11] = \{11\}$ and $[19] = \{19, 29\}$.

## Rubric Notes

Point weight printed in the source: 20.00, attempt scored 20.00/20.00 (Question 2, state Correct).

Official values from the review:

| Part | Value |
| --- | --- |
| Kardinalitas $R$ | 24 |
| Banyak partisi | 5 |
| Kelas $[2]$ | 2, 7, 17 |
| Kelas $[11]$ | 11 |
| Kelas $[19]$ | 19, 29 |

All values were re-checked with Python by enumerating $A \times A$, and the class list and $|R| = 24$ match.
