---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q12"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 12
question_label: "Contoh 25"
points: null
language: "id"
topics:
  - "vector-spaces"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q12.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 36)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide prints the answer 7 - 4 = 3 after the question, so the problem keeps the setup and asks for the count."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 25:

Jika $A$ adalah matrik $5\times7$ dengan rank $4$, dan jika $Ax=b$ adalah sistem linier konsisten, berapa parameter bebas yang dimiliki solusi umum dari sistem tersebut?

## Hint

Use Teorema 5.10: a consistent system with $n$ unknowns and $\operatorname{rank}(A)=r$ has $n-r$ free parameters.

## Solution

The matrix $A$ has $n=7$ columns and rank $r=4$. Because $Ax=b$ is consistent, Teorema 5.10 applies:

$$\text{banyak parameter bebas}=n-r=7-4=3.$$

Equivalently, the nullity of $A$ is $7-4=3$, and the general solution is a particular solution plus a linear combination of $3$ basis vectors of $\operatorname{Null}(A)$.

For example, take $A$ to be the $5\times7$ matrix whose first four rows are $\begin{bmatrix}I_4&0\end{bmatrix}$ and whose fifth row is zero. With $x_p=(1,2,3,4,0,0,0)$ and $b=Ax_p=(1,2,3,4,0)$, the general solution has $x_5$, $x_6$, $x_7$ free, which is $3$ parameters.
