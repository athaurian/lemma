---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q162"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.6, Exercise Set 1.6"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es16"
question_number: 26
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q162.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 82)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Colors in print media, on computer monitors, and on television screens are implemented using what are called "color models." For example, in the RGB model, colors are created by mixing percentages of red (R), green (G), and blue (B), and in the YIQ model (used in TV broadcasting), colors are created by mixing percentages of luminescence (Y) with percentages of a chrominance factor (I) and a chrominance factor (Q). The conversion from the RGB model to the YIQ model is accomplished by the matrix equation
$$\begin{bmatrix}Y\\I\\Q\end{bmatrix}=\begin{bmatrix}.299&.587&.114\\.596&-.275&-.321\\.212&-.523&.311\end{bmatrix}\begin{bmatrix}R\\G\\B\end{bmatrix}$$

What matrix would you use to convert the YIQ model to the RGB model?

## Hint

The RGB to YIQ conversion is multiplication by a matrix $M$. The reverse conversion solves that equation for the RGB vector, which needs $M^{-1}$.

## Solution

Let $M=\begin{bmatrix}.299&.587&.114\\.596&-.275&-.321\\.212&-.523&.311\end{bmatrix}$. The given equation is
$$\begin{bmatrix}Y\\I\\Q\end{bmatrix}=M\begin{bmatrix}R\\G\\B\end{bmatrix}.$$
Now $\det M=-\frac{7919}{31250}\approx-0.2534\neq0$, so $M$ is invertible, and
$$\begin{bmatrix}R\\G\\B\end{bmatrix}=M^{-1}\begin{bmatrix}Y\\I\\Q\end{bmatrix}.$$

So the matrix that converts YIQ to RGB is
$$M^{-1}\approx\begin{bmatrix}1&.9557&.6199\\1&-.2716&-.6469\\1&-1.1082&1.7051\end{bmatrix},$$
with the entries rounded to four decimal places.
