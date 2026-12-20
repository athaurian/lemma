---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 43
question_label: "43"
language: "en"
topics:
  - "linear-systems"
  - "matrix-algebra"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 39 / book p. 25)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Prove that if $ad - bc \neq 0$, then the reduced row echelon form of
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix} \text{ is } \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

(b) Use the result in part (a) to prove that if $ad - bc \neq 0$, then the linear system
$$\begin{aligned} ax + by &= k \\ cx + dy &= l \end{aligned}$$
has exactly one solution.

## Hint

In part (a), split into the cases $a \neq 0$ and $a = 0$. In part (b), apply the same row operations to the augmented matrix.

## Solution

(a) First suppose $a \neq 0$. Multiply row 1 by $1/a$ and subtract $c$ times it from row 2:
$$\begin{bmatrix} a & b \\ c & d \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & \frac{b}{a} \\ 0 & d - \frac{bc}{a} \end{bmatrix} = \begin{bmatrix} 1 & \frac{b}{a} \\ 0 & \frac{ad - bc}{a} \end{bmatrix}.$$
Since $ad - bc \neq 0$, the $(2,2)$ entry is nonzero. Multiply row 2 by $\frac{a}{ad-bc}$ to get $[0\ 1]$, then subtract $\frac{b}{a}$ times row 2 from row 1. The result is $\begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}$.

If $a = 0$, then $-bc = ad - bc \neq 0$, so $b \neq 0$ and $c \neq 0$. Interchange the rows, divide row 1 by $c$ and row 2 by $b$, and eliminate upward:
$$\begin{bmatrix} 0 & b \\ c & d \end{bmatrix} \longrightarrow \begin{bmatrix} c & d \\ 0 & b \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & \frac{d}{c} \\ 0 & 1 \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$
In both cases the reduced row echelon form is the identity.

(b) Apply the same row operations to the augmented matrix:
$$\begin{bmatrix} a & b & k \\ c & d & l \end{bmatrix} \longrightarrow \begin{bmatrix} 1 & 0 & x_0 \\ 0 & 1 & y_0 \end{bmatrix}$$
for some numbers $x_0, y_0$ (the operations never touch the invertibility conditions of part (a) and the constants just transform along). The reduced system is $x = x_0$, $y = y_0$, so the solution exists and is unique.