---
id: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Ruang Baris, Ruang Kolom, Ruang Null (Materi Ajar 5_3, Jan 2023)"
paper_slug: "alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1"
question_number: 5
question_label: "Contoh 23"
points: null
language: "id"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-18-materi-ajar-5-3-rvu-ruang-baris-kolom-null-januari-2023-1-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/18_Materi Ajar 5_3 RVU Ruang baris kolom null Januari 2023 (1).pdf (p. 18-20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Worked example with the full answer printed on the slides. No rubric file exists."
  - "Academic year and term are not printed on the slides."
---

## Problem

Contoh 23:

Tentukan rank dan nulitas dari matrik $A$ di bawah ini:

$$A=\begin{bmatrix}-1&2&0&4&5&-3\\3&-7&2&0&1&4\\2&-5&2&4&6&1\\4&-9&2&-4&-4&7\end{bmatrix}$$

## Hint

Reduce $A$ to reduced row echelon form. The rank is the number of leading ones, and the nullity is the number of free variables, which equals the number of columns minus the rank.

## Solution

The reduced row echelon form of $A$ is

$$\operatorname{EBT}(A)=\begin{bmatrix}1&0&-4&-28&-37&13\\0&1&-2&-12&-16&5\\0&0&0&0&0&0\\0&0&0&0&0&0\end{bmatrix}.$$

There are two leading ones, so the row space and the column space both have dimension $2$:

$$\operatorname{rank}(A)=2.$$

To find the nullity, solve $Ax=0$ using $\operatorname{EBT}(A)$:

$$x_1-4x_3-28x_4-37x_5+13x_6=0,\qquad x_2-2x_3-12x_4-16x_5+5x_6=0.$$

Take $x_3=r$, $x_4=s$, $x_5=t$ and $x_6=u$. Then

$$x_1=4r+28s+37t-13u,\qquad x_2=2r+12s+16t-5u,$$

so

$$x=r v_1+s v_2+t v_3+u v_4,$$

with

$$v_1=\begin{bmatrix}4\\2\\1\\0\\0\\0\end{bmatrix},\quad v_2=\begin{bmatrix}28\\12\\0\\1\\0\\0\end{bmatrix},\quad v_3=\begin{bmatrix}37\\16\\0\\0\\1\\0\end{bmatrix},\quad v_4=\begin{bmatrix}-13\\-5\\0\\0\\0\\1\end{bmatrix}.$$

These four vectors form a basis of $\operatorname{Null}(A)$, hence

$$\text{Basis }\operatorname{Null}(A)=\{v_1,v_2,v_3,v_4\},\qquad \operatorname{nulitas}(A)=4.$$

Check: $\operatorname{rank}(A)+\operatorname{nulitas}(A)=2+4=6$, the number of columns.
