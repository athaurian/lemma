---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q08"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.12 (Fractals)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1012"
question_number: 8
question_label: "8"
language: "en"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 652 / book p. 638)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 780, Answers to Exercises)"
---

## Problem

Show that the four similitudes
$$T_1\begin{bmatrix} x \\ y \end{bmatrix}=\frac{3}{4}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}, \qquad T_2\begin{bmatrix} x \\ y \end{bmatrix}=\frac{3}{4}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} 1/4 \\ 0 \end{bmatrix},$$
$$T_3\begin{bmatrix} x \\ y \end{bmatrix}=\frac{3}{4}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} 0 \\ 1/4 \end{bmatrix}, \qquad T_4\begin{bmatrix} x \\ y \end{bmatrix}=\frac{3}{4}\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} x \\ y \end{bmatrix}+\begin{bmatrix} 1/4 \\ 1/4 \end{bmatrix}$$
express the unit square as the union of four overlapping squares. Evaluate the right-hand side of Equation (2) for the values of $k$ and $s$ determined by these similitudes, and show that the result is not the correct value of the Hausdorff dimension of the unit square. [Note: This exercise shows the necessity of the nonoverlapping condition in the definition of a self-similar set and its Hausdorff dimension.]

## Hint

Each image is a square of side $3/4$. Check that their union covers the unit square, then substitute $k=4$, $s=3/4$ into $k s^{d}=1$.

## Solution

Each $T_i$ has matrix part $\frac{3}{4}I$, so each image $T_i(U)$ is a square of side $3/4$ with lower left corner $(0,0)$, $(1/4,0)$, $(0,1/4)$, or $(1/4,1/4)$ respectively.

These four squares cover the unit square: writing $A=[0,3/4]$ and $B=[1/4,1]$, the union is
$$(A\times A)\cup(B\times A)\cup(A\times B)\cup(B\times B)=(A\cup B)\times(A\cup B)=[0,1]\times[0,1],$$
since $A\cup B=[0,1]$. The squares overlap, for example on $[1/4,3/4]\times[1/4,3/4]$, so this is not a nonoverlapping self-similar decomposition.

With $k=4$ and $s=3/4$, Equation (2) gives
$$4\left(\frac{3}{4}\right)^{d}=1 \implies d=\frac{\ln 4}{\ln(4/3)}\approx 4.818,$$
which is not the Hausdorff dimension $2$ of the unit square. The discrepancy occurs because Equation (2) is only valid when the images $T_i(S)$ are nonoverlapping, which they are not here.

## Rubric Notes

Official answer key: $\ln(4)/\ln(4/3)=4.818\ldots$
