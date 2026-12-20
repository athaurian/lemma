---
id: "alin-uts-2024-q17"
course: "alin"
academic_year: "2024/2025"
term: "Even"
assessment_type: "slides"
assessment_title: "Asistensi UTS Aljabar Linear Genap 2024/2025"
paper_slug: "alin-uts-2024"
question_number: 17
question_label: "17"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-uts-2024-q17.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Asistensi (Soal Latihan)/Asistensi 2024／2025 Genap/Asistensi UTS Aljabar Linear Genap 2024-2025.pptx (slides 46-47)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Apakah $\{(1,1,2), (1,0,5), (1,2,-1)\}$ merentang $R^3$?

## Hint

Put the three vectors as rows of a matrix and compare its rank with $\dim R^3 = 3$.

## Solution

**No.** Build $A$ with the given vectors as rows:
$$A = \begin{pmatrix} 1 & 1 & 2 \\ 1 & 0 & 5 \\ 1 & 2 & -1 \end{pmatrix}.$$
Row-reducing: $R_2 \leftarrow R_2 - R_1 = (0,-1,3)$ and $R_3 \leftarrow R_3 - R_1 = (0,1,-3) = -R_2$, so
$$A \sim \begin{pmatrix} 1 & 1 & 2 \\ 0 & -1 & 3 \\ 0 & 0 & 0 \end{pmatrix}.$$
Hence $\operatorname{rank}(A) = 2$. A set of vectors spans $R^3$ exactly when the rank of the matrix formed from them equals $\dim R^3 = 3$. Since $2 \neq 3$, the set does not span $R^3$. (Equivalently, $(1,2,-1) = -2(1,1,2) + 3(1,0,5)$, so the three vectors only span a plane.)