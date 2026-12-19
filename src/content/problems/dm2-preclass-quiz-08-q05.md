---
id: "dm2-preclass-quiz-08-q05"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 08 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-08"
question_number: 5
question_label: "5"
points: 15
language: "id"
topics:
  - "relations"
difficulty: 1
question_format: "short-answer"
correct_choice:
  - "3"
  - "{1,3,4}"
  - "{2,5}"
  - "{1,3,4}"
  - "{1,3,4}"
  - "{2,5}"
  - "{6}"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 08_ Attempt review.pdf (pp. 7-8)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 5 correct (15.00/15.00)."
  - "One numeric fill-in followed by six multi-select groups, one for each class [1] to [6]. correct_choice lists the number and then the members of each class in reading order."
  - "The source PDF draws the formulas as vector outlines. The statements were read from 300 DPI region renders and cross-checked against the tagged PDF's MathJax alt text."
  - "The attempt entries were replaced by [Blank] placeholders and by plain option rows in the Problem section, and the official values are recorded in Rubric Notes."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Diketahui himpunan $A = \{1,2,3,4,5,6\}$. Diketahui pula $R = \{(1,1),(1,3),(1,4),(2,2),(2,5),(3,1),(3,3),(3,4),(4,1),(4,3),(4,4),(5,2),(5,5),(6,6)\}$ merupakan relasi ekuivalen pada $A$.

Ada berapa kelas ekuivalen berbeda berdasarkan relasi $R$? (Tulis angkanya saja) [Blank]

Pilihlah semua anggota $A$ yang merupakan anggota kelas $[1]$.

☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ 6

Pilihlah semua anggota $A$ yang merupakan anggota kelas $[2]$.

☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ 6

Pilihlah semua anggota $A$ yang merupakan anggota kelas $[3]$.

☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ 6

Pilihlah semua anggota $A$ yang merupakan anggota kelas $[4]$.

☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ 6

Pilihlah semua anggota $A$ yang merupakan anggota kelas $[5]$.

☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ 6

Pilihlah semua anggota $A$ yang merupakan anggota kelas $[6]$.

☐ 1 ☐ 2 ☐ 3 ☐ 4 ☐ 5 ☐ 6

## Hint

For an equivalence relation, $[a]$ is the set of all elements related to $a$. Read the pairs of $R$ row by row, or check which elements are linked to $a$ directly and through chains.

## Solution

Group the elements of $A$ by the pairs of $R$:

| $a$ | $[a]$ |
| --- | --- |
| 1 | $\{1,3,4\}$ |
| 2 | $\{2,5\}$ |
| 3 | $\{1,3,4\}$ |
| 4 | $\{1,3,4\}$ |
| 5 | $\{2,5\}$ |
| 6 | $\{6\}$ |

The distinct classes are $\{1,3,4\}$, $\{2,5\}$ and $\{6\}$, so the answer is 3.

## Rubric Notes

Point weight printed in the source: 15.00, attempt scored 15.00/15.00 (Question 5, state Correct).

Official values from the review:

| Part | Value |
| --- | --- |
| Jumlah kelas ekuivalen | 3 |
| Kelas $[1]$ | 1, 3, 4 |
| Kelas $[2]$ | 2, 5 |
| Kelas $[3]$ | 1, 3, 4 |
| Kelas $[4]$ | 1, 3, 4 |
| Kelas $[5]$ | 2, 5 |
| Kelas $[6]$ | 6 |

All values were re-checked with Python by grouping $A$ through $R$, and the class partition is $\{\{1,3,4\},\{2,5\},\{6\}\}$.
