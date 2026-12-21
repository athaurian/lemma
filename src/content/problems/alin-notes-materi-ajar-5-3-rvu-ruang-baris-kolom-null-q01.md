---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q01"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 1
question_label: "Coll(A), Row(A), Null(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q01.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 5)"
rubric_files: []
has_diagram: false
audit_notes:
  - "Photographed slide page with handwritten annotations. The printed text is legible. The annotations only mark the dimensions of each space, so the solution is derived and checked with SymPy."
  - "Academic year and term are not printed on the slides."
---

## Problem

Tentukan $\operatorname{Coll}(A)$, $\operatorname{Row}(A)$, dan $\operatorname{Null}(A)$ untuk

$$A=\begin{bmatrix}1&10&0\\0&0&1\end{bmatrix},$$

kemudian tentukan pula $\operatorname{Coll}(A^T)$, $\operatorname{Row}(A^T)$, dan $\operatorname{Null}(A^T)$ untuk

$$A^T=\begin{bmatrix}1&0\\10&0\\0&1\end{bmatrix}.$$

## Hint

$\operatorname{Coll}(A)$ is the span of the columns, $\operatorname{Row}(A)$ is the span of the rows, and $\operatorname{Null}(A)$ is the solution set of $Ax=0$. For $A^T$ the three spaces swap roles: its column space is the row space of $A$ and its row space is the column space of $A$.

## Solution

For $A=\begin{bmatrix}1&10&0\\0&0&1\end{bmatrix}$ (a $2\times3$ matrix):

- Columns: $(1,0)$, $(10,0)$, $(0,1)$. So $\operatorname{Coll}(A)=\operatorname{span}\{(1,0),(10,0),(0,1)\}=\mathbb{R}^2$.
- Rows: $(1,10,0)$, $(0,0,1)$. So $\operatorname{Row}(A)=\operatorname{span}\{(1,10,0),(0,0,1)\}=\{(a,b,c): b=10a\}$, a plane in $\mathbb{R}^3$.
- Null: solve $x_1+10x_2=0$ and $x_3=0$, giving $x=t(-10,1,0)$. So $\operatorname{Null}(A)=\operatorname{span}\{(-10,1,0)\}$.

For $A^T=\begin{bmatrix}1&0\\10&0\\0&1\end{bmatrix}$ (a $3\times2$ matrix):

- Columns: $(1,10,0)$, $(0,0,1)$, so $\operatorname{Coll}(A^T)=\operatorname{span}\{(1,10,0),(0,0,1)\}=\operatorname{Row}(A)$.
- Rows: $(1,0)$, $(10,0)$, $(0,1)$, so $\operatorname{Row}(A^T)=\operatorname{span}\{(1,0),(10,0),(0,1)\}=\mathbb{R}^2=\operatorname{Coll}(A)$.
- Null: solve $y_1=0$, $10y_1=0$, $y_2=0$, so $\operatorname{Null}(A^T)=\{(0,0)\}$.

Dimension check: $\operatorname{rank}(A)=2$ and $\operatorname{nulitas}(A)=1$, and $3=2+1$. Also $\operatorname{rank}(A^T)=2$ and $\operatorname{nulitas}(A^T)=0$, and $2=2+0$.
