---
id: "dm1-notes-rosen-discrete-math-8e-c0194-q109"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 8th ed. (pp. 194-218)"
paper_slug: "dm1-notes-rosen-discrete-math-8e-c0194"
question_number: 109
question_label: "2.6 #20"
points: null
language: "en"
topics:
  - "sets"
proposed_topics:
  - "matrices"
  - "matrix-arithmetic"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm1-notes-rosen-discrete-math-8e-c0194-q109.py"
source_files:
  - "/home/renowned/Library/Kenneth H. Rosen/Discrete Mathematics and Its Applications, 8th Edition (96)/Discrete Mathematics and Its Applications, - Kenneth H. Rosen.pdf (p. 217)"
references:
  - kind: problem
    id: dm1-notes-rosen-discrete-math-8e-c0194-q108
has_diagram: false
audit_notes:
  - "Matrices are outside the locked dm1 taxonomy, so the closest slug (sets) is used and matrices is proposed."
---

## Problem

Let

$$
A = \begin{bmatrix} -1 & 2 \\ 1 & 3 \end{bmatrix}.
$$

a) Find $A^{-1}$. [Hint: Use Exercise 19.]

b) Find $A^3$.

c) Find $(A^{-1})^3$.

d) Use your answers to (b) and (c) to show that $(A^{-1})^3$ is the inverse of $A^3$.

## Hint

For (a), $\det A = ad - bc = -5$. For (d), $(A^{-1})^3 A^3 = A^{-1}A^{-1}A^{-1}AAA = I$.

## Solution

a) $\det A = (-1)(3) - (2)(1) = -5$, so by Exercise 19,

$$
A^{-1} = \frac{1}{-5}\begin{bmatrix} 3 & -2 \\ -1 & -1 \end{bmatrix} = \boxed{\begin{bmatrix} -\frac35 & \frac25 \\[1mm] \frac15 & \frac15 \end{bmatrix}}.
$$

b) $A^2 = \begin{bmatrix} 3 & 4 \\ 2 & 11 \end{bmatrix}$ and $A^3 = A^2 A = \boxed{\begin{bmatrix} 1 & 18 \\ 9 & 37 \end{bmatrix}}$.

c) $(A^{-1})^2 = \begin{bmatrix} \frac{11}{25} & -\frac{4}{25} \\[1mm] -\frac{2}{25} & \frac{3}{25} \end{bmatrix}$ and $(A^{-1})^3 = (A^{-1})^2 A^{-1} = \boxed{\begin{bmatrix} -\frac{37}{125} & \frac{18}{125} \\[1mm] \frac{9}{125} & -\frac{1}{125} \end{bmatrix}}$.

d) $(A^{-1})^3 A^3 = A^{-1}A^{-1}A^{-1} A A A = I$ and likewise $A^3 (A^{-1})^3 = I$, so $(A^{-1})^3$ is the inverse of $A^3$. This also matches part (b) of the next exercise: $(A^3)^{-1} = \frac{1}{-125}\begin{bmatrix} 37 & -18 \\ -9 & 1 \end{bmatrix}$, the same matrix.
