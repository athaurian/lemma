---
id: "alin-notes-6-4-rhkd-lss-q04"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "notes"
assessment_title: "Aljabar Linear - 6.4 Ruang Hasil Kali Dalam (Kuadrat Terkecil)"
paper_slug: "alin-notes-6-4-rhkd-lss"
question_number: 4
question_label: "Contoh 16"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-6-4-rhkd-lss-q04.py"
source_files:
  - "previous-years/ik-22/semester-2/Aljabar Linear/Materi/6.4 RHKD LSS.pdf (p. 20)"
rubric_files: []
has_diagram: false
---

## Problem

Diberikan titik2 $(0, 0)$, $(1, 2)$, dan $(2, 7)$. Akan dicari persamaan garis lurus yang merepresentasikan data tersebut. Kita konstruksi spl dari data-data yang ada.

Misalkan persamaan garis lurus adalah $y = ax + b$. Kita akan mencari $a$ dan $b$.

Jika titik berada pada garis, maka $a$ dan $b$ memenuhi persamaan berikut:

$$0 = a \cdot 0 + b$$

$$2 = a \cdot 1 + b$$

$$7 = a \cdot 2 + b$$

dalam bentuk matriks ditulis:

$$\begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix} \begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 0 \\ 2 \\ 7 \end{bmatrix}$$

## Hint

The three equations are inconsistent. Minimize the residual instead: multiply both sides by $M^T$ and solve the normal system $M^T M v = M^T b$.

## Solution

With

$$M = \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix}, \qquad v = \begin{bmatrix} a \\ b \end{bmatrix}, \qquad b = \begin{bmatrix} 0 \\ 2 \\ 7 \end{bmatrix},$$

the system is $Mv = b$. It has more equations than unknowns and is inconsistent. The least squares solution solves the normal system $M^T M v = M^T b$:

$$M^T M = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \end{bmatrix} \begin{bmatrix} 0 & 1 \\ 1 & 1 \\ 2 & 1 \end{bmatrix} = \begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix},$$

$$M^T b = \begin{bmatrix} 0 & 1 & 2 \\ 1 & 1 & 1 \end{bmatrix} \begin{bmatrix} 0 \\ 2 \\ 7 \end{bmatrix} = \begin{bmatrix} 16 \\ 9 \end{bmatrix}.$$

So

$$\begin{bmatrix} 5 & 3 \\ 3 & 3 \end{bmatrix} \begin{bmatrix} a \\ b \end{bmatrix} = \begin{bmatrix} 16 \\ 9 \end{bmatrix}.$$

The equations are $5a + 3b = 16$ and $3a + 3b = 9$. Subtracting gives $2a = 7$, so $a = \frac{7}{2}$. Then $3b = 9 - \frac{21}{2} = -\frac{3}{2}$, giving $b = -\frac{1}{2}$.

$$\boxed{y = \frac{7}{2}x - \frac{1}{2}}$$

The residuals are $-\frac{1}{2}$, $1$, $-\frac{1}{2}$, so the sum of squared errors is $\frac{1}{4} + 1 + \frac{1}{4} = \frac{3}{2}$.