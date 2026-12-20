---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Kelas A & B (SPL dan Aljabar Matriks)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-spl-dan-aljabar-matriks"
question_number: 11
question_label: "11"
points: null
language: "id"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "mcq"
choices:
  - key: "a"
    text: "Matriks augmented A memiliki baris identik"
  - key: "b"
    text: "SPL homogen Ax = 0 memiliki solusi non trivial"
  - key: "c"
    text: "SPL Ax = b tidak konsisten"
  - key: "d"
    text: "EBT(A) memiliki baris nol"
correct_choice:
  - "a"
  - "b"
  - "d"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A _ B (SPL dan Aljabar Matriks).pdf (pp. 22-23)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide's key is A, B, D. Option A does not follow: a zero row in the reduced form means the rows are linearly dependent, not that two rows are identical (A = [[1,2],[2,4]] is a counterexample). The solution keeps the slide's key and explains the strict reading."
---

## Problem

$A$ matriks persegi dengan $\operatorname{EBT}(A)$ bukan matriks identitas, maka .... (jawaban bisa lebih dari 1)

A. Matriks augmented $A$ memiliki baris identik

B. SPL homogen $Ax = 0$ memiliki solusi non trivial

C. SPL $Ax = b$ tidak konsisten

D. $\operatorname{EBT}(A)$ memiliki baris nol

## Hint

For a square matrix, not being the identity in reduced form means a pivot is missing. What does a missing pivot imply about the columns and about $Ax = 0$?

## Solution

The slide's key is **A, B, D**.

Since $A$ is square and $\operatorname{EBT}(A) \neq I$, the reduced row echelon form has fewer than $n$ leading ones, hence it contains at least one zero row (D).

- With a zero row the rank is below $n$, so $Ax = 0$ has a free variable and therefore nontrivial solutions (B).
- $Ax = b$ may still be consistent: it can have infinitely many solutions, so C does not follow.

As for A: a zero row in the reduced form means the rows of $A$ are linearly dependent, which does not force two rows to be identical. For example

$$A = \begin{pmatrix} 1 & 2 \\ 2 & 4 \end{pmatrix}$$

reduces to $\begin{pmatrix} 1 & 2 \\ 0 & 0 \end{pmatrix}$ with no identical rows.

[Verification Note: strictly, only B and D follow from the hypothesis. The key includes A through the slide's chain "zero row implies identical rows", which is not valid in general.]
