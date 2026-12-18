---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q108"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 108
question_label: "2.6 #19"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Let $A$ be the $2 \times 2$ matrix

$$
A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}.
$$

Show that if $ad - bc \ne 0$, then

$$
A^{-1} = \begin{bmatrix} \dfrac{d}{ad - bc} & \dfrac{-b}{ad - bc} \\[2mm] \dfrac{-c}{ad - bc} & \dfrac{a}{ad - bc} \end{bmatrix}.
$$

## Hint

Multiply $A$ by the proposed matrix and use that the off-diagonal entries cancel while the diagonal ones equal $ad - bc$.

## Solution

Compute

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}
\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}
= \begin{bmatrix} ad - bc & -ab + ba \\ cd - dc & -cb + da \end{bmatrix}
= \begin{bmatrix} ad - bc & 0 \\ 0 & ad - bc \end{bmatrix}
= (ad - bc) I_2.
$$

Since $ad - bc \ne 0$, dividing by it gives

$$
\begin{bmatrix} a & b \\ c & d \end{bmatrix}
\cdot \frac{1}{ad-bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix} = I_2.
$$

The same computation in the other order also gives $I_2$ (the product of the two matrices is symmetric in this argument), so the displayed matrix is the inverse of $A$.
