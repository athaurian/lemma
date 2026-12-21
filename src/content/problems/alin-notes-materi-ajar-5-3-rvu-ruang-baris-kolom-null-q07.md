---
id: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q07"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - Materi Ajar 5.3 RVU Ruang Baris, Kolom, Null"
paper_slug: "alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null"
question_number: 7
question_label: "Tentukan Basis Coll(A), Row(A), Null(A)"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-materi-ajar-5-3-rvu-ruang-baris-kolom-null-q07.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Materi/Annotated/Materi Ajar 5_3 RVU Ruang Baris, Kolom, Null.pdf (p. 14, 21-22)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The slide title prints a doubled comma: \"Tentukan Basis Coll(A), , Row(A), Null(A)\"."
  - "Basis Coll(A) uses the pivot columns of the original A, as the slide's handwritten note stresses."
  - "Academic year and term are not printed on the slides."
---

## Problem

Tentukan Basis $\operatorname{Coll}(A)$, $\operatorname{Row}(A)$, $\operatorname{Null}(A)$ untuk

$$A=\begin{bmatrix}-2&-5&8&0&-17\\1&3&-5&1&5\\3&11&-19&7&1\\1&7&-13&5&-3\end{bmatrix}.$$

Kalian bisa menentukan basis $\operatorname{Coll}(A)$, $\operatorname{Null}(A)$, $\operatorname{Row}(A)$ dengan mudah jika dapat menjawab pertanyaan di 3 slide berikut.

## Hint

Reduce $A$ to reduced row echelon form. The nonzero rows of the echelon form give a basis of the row space, the pivot columns of the original $A$ give a basis of the column space, and the solutions of $Ax=0$ written with the free variables give a basis of the null space.

## Solution

Reducing $A$ by elementary row operations gives

$$\operatorname{EBT}(A)=\begin{bmatrix}1&0&1&0&1\\0&1&-2&0&3\\0&0&0&1&-5\\0&0&0&0&0\end{bmatrix},$$

with pivots in columns $1$, $2$, and $4$.

Row space. The nonzero rows of $\operatorname{EBT}(A)$ form a basis:

$$\text{Basis } \operatorname{Row}(A)=\{(1,0,1,0,1),(0,1,-2,0,3),(0,0,0,1,-5)\}.$$

Null space. From $\operatorname{EBT}(A)x=0$:

$$x_1+x_3+x_5=0,\qquad x_2-2x_3+3x_5=0,\qquad x_4-5x_5=0.$$

With the free parameters $x_3=s$ and $x_5=t$,

$$x_1=-s-t,\quad x_2=2s-3t,\quad x_3=s,\quad x_4=5t,\quad x_5=t,$$

so

$$x=s\begin{bmatrix}-1\\2\\1\\0\\0\end{bmatrix}+t\begin{bmatrix}-1\\-3\\0\\5\\1\end{bmatrix},\qquad s,t\in\mathbb{R},$$

and

$$\text{Basis } \operatorname{Null}(A)=\left\{\begin{bmatrix}-1\\2\\1\\0\\0\end{bmatrix},\begin{bmatrix}-1\\-3\\0\\5\\1\end{bmatrix}\right\}.$$

Column space. The pivot columns of $\operatorname{EBT}(A)$ are columns $1$, $2$, $4$, so the corresponding columns of the original $A$ form a basis:

$$\text{Basis } \operatorname{Coll}(A)=\left\{\begin{bmatrix}-2\\1\\3\\1\end{bmatrix},\begin{bmatrix}-5\\3\\11\\7\end{bmatrix},\begin{bmatrix}0\\1\\7\\5\end{bmatrix}\right\}.$$

The rank is $3$ and the nullity is $2$, and $3+2=5$ matches the number of columns.
