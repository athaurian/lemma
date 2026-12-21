---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 4
question_label: "Tentukan basis Row(A) dan Coll(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q04.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 10-11)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide also prints two intermediate matrices A1 and A2. Both print 7 as the last entry of row 2 where the row reduction of A gives -7, so they are not reproduced and only A and the final EBT(A) are transcribed."
  - "The task asks for basis Row(A) and basis Coll(A), while the printed solution continues with basis Null(A). The solution covers the asked bases and keeps the null space part as the slide's continuation."
  - "The slide ends the task sentence with a semicolon, transcribed here with a period."
  - "Academic year and term are not printed on the slides."
---

## Problem

Perhatikan matriks-matriks berikut.

$$A=\begin{bmatrix}-2&-5&8&0&-17\\1&3&-5&1&5\\3&11&-19&7&1\\1&7&-13&5&-3\end{bmatrix},\qquad \operatorname{EBT}(A)=\begin{bmatrix}1&0&1&0&1\\0&1&-2&0&3\\0&0&0&1&-5\\0&0&0&0&0\end{bmatrix}$$

Diketahui bahwa matriks-matriks di atas ekuivalen baris. Tentukan basis $\operatorname{Row}(A)$ dan basis $\operatorname{Coll}(A)$.

## Hint

The nonzero rows of the reduced echelon form span the row space. For the column space, use the pivot columns of $\operatorname{EBT}(A)$ as positions and take the corresponding columns of the original $A$, not of $\operatorname{EBT}(A)$.

## Solution

The pivots of

$$\operatorname{EBT}(A)=\begin{bmatrix}1&0&1&0&1\\0&1&-2&0&3\\0&0&0&1&-5\\0&0&0&0&0\end{bmatrix}$$

are in columns $1$, $2$ and $4$.

**Basis of the row space.** The nonzero rows of $\operatorname{EBT}(A)$ are a basis of $\operatorname{Row}(A)$:

$$\text{Basis }\operatorname{Row}(A)=\{(1,0,1,0,1),(0,1,-2,0,3),(0,0,0,1,-5)\}.$$

**Basis of the column space.** The pivot columns of $\operatorname{EBT}(A)$ are columns $1$, $2$, $4$, so the corresponding columns of the original $A$ form a basis:

$$\text{Basis }\operatorname{Coll}(A)=\left\{\begin{bmatrix}-2\\1\\3\\1\end{bmatrix},\begin{bmatrix}-5\\3\\11\\7\end{bmatrix},\begin{bmatrix}0\\1\\7\\5\end{bmatrix}\right\}.$$

**Continuation: null space.** Solving $\operatorname{EBT}(A)x=0$ gives

$$x_1+x_3+x_5=0,\qquad x_2-2x_3+3x_5=0,\qquad x_4-5x_5=0.$$

With the free parameters $x_3=s$ and $x_5=t$:

$$x_1=-s-t,\qquad x_2=2s-3t,\qquad x_4=5t,$$

so

$$x=s\begin{bmatrix}-1\\2\\1\\0\\0\end{bmatrix}+t\begin{bmatrix}-1\\-3\\0\\5\\1\end{bmatrix},\qquad s,t\in\mathbb{R},$$

and

$$\text{Basis }\operatorname{Null}(A)=\left\{\begin{bmatrix}-1\\2\\1\\0\\0\end{bmatrix},\begin{bmatrix}-1\\-3\\0\\5\\1\end{bmatrix}\right\}.$$

The rank is $3$ and the nullity is $2$, and $3+2=5$ is the number of columns.
