---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q09"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 9
question_label: "09"
points: null
language: "id"
topics:
  - "linear-systems"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: "5 dan 4"
  - key: "b"
    text: "4 dan 5"
  - key: "c"
    text: "5 dan 5"
  - key: "d"
    text: "Semua Benar"
correct_choice: "b"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 18-19)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide's key is B. It reads the question as asking which order guarantees a free parameter. If 'memungkinkan' is read as merely possible, every option could occur, since a free parameter is present whenever rank(A) < n."
---

## Problem

Terdapat matriks koefisien $Ax = b$ dengan ordo $m \times n$, diketahui solusi SPL $Ax = b$ memiliki parameter bebas. Dengan demikian, nilai $m$ dan $n$ dari matriks $A$ tersebut yang memungkinkan adalah

A. 5 dan 4

B. 4 dan 5

C. 5 dan 5

D. Semua Benar

## Hint

The number of free parameters is the number of unknowns minus the rank. How large can the rank be when there are fewer rows than columns?

## Solution

**B. 4 dan 5.** For an $m \times n$ coefficient matrix the number of free parameters is $n - \operatorname{rank}(A)$, so a free parameter exists exactly when $\operatorname{rank}(A) < n$.

If $m < n$, then $\operatorname{rank}(A) \le m < n$, so a free parameter is guaranteed. Among the options, $m = 4$ and $n = 5$ is the pair with fewer rows than columns.

Strictly speaking, a free parameter can also occur when $m \ge n$ if the rank is small enough (a $5 \times 4$ matrix of rank $3$ has one free parameter), so under the reading "merely possible" every option could occur. The key reads the question as "guaranteed", which singles out B.
