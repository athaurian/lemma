---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 7
question_label: "Contoh 25"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 25)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide prints the answer 7 - 4 = 3 after the question, so the problem keeps the setup and asks for the count."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 25:

Jika $A$ adalah matrik $5\times 7$ dengan rank $4$, dan jika $Ax=b$ adalah sistem linier konsisten, berapa parameter bebas yang dimiliki solusi umum dari sistem tersebut?

## Hint

Use Teorema 5.10: a consistent system with $n$ unknowns and $\operatorname{rank}(A)=r$ has $n-r$ free parameters.

## Solution

The matrix $A$ has $n=7$ columns and rank $r=4$. Because $Ax=b$ is consistent, Teorema 5.10 applies:

$$\text{banyak parameter bebas}=n-r=7-4=3.$$

Equivalently, the nullity of $A$ is $7-4=3$, and the general solution is one particular solution plus a linear combination of $3$ basis vectors of $\operatorname{Null}(A)$.

For example, take $A$ to be the $5\times 7$ matrix whose first four rows are $\begin{bmatrix}I_4&0\end{bmatrix}$ and whose fifth row is zero. With $x_p=(1,2,3,4,0,0,0)$ and $b=Ax_p=(1,2,3,4,0)$, the variables $x_5$, $x_6$ and $x_7$ are free, which is $3$ parameters.
