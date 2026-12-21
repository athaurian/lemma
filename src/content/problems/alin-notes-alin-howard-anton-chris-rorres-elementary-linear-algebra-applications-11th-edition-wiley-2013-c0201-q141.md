---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.4 (Coordinates and Basis)"
paper_slug: "alin-anton-11e-es44"
question_number: 141
question_label: "27"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 221)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A24, Answers to Exercises)"
has_diagram: false
---

## Problem

Consider the coordinate vectors
$$[\mathbf{w}]_S = \begin{bmatrix} 6 \\ -1 \\ 4 \end{bmatrix}, \quad [\mathbf{q}]_S = \begin{bmatrix} 3 \\ 0 \\ 4 \end{bmatrix}, \quad [B]_S = \begin{bmatrix} -8 \\ 7 \\ 6 \\ 3 \end{bmatrix}$$

(a) Find $\mathbf{w}$ if $S$ is the basis in Exercise 2.

(b) Find $\mathbf{q}$ if $S$ is the basis in Exercise 3.

(c) Find $B$ if $S$ is the basis in Exercise 5.

## Hint

Use $\mathbf{w} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2 + c_3\mathbf{u}_3$ with $(c_1, c_2, c_3) = [\mathbf{w}]_S$, and similarly for the other bases.

## Solution

(a) With $S = \{(3, 1, -4), (2, 5, 6), (1, 4, 8)\}$,
$$\mathbf{w} = 6(3,1,-4) - 1(2,5,6) + 4(1,4,8) = (20, 17, 2).$$

(b) With $S = \{x^2 + 1, x^2 - 1, 2x - 1\}$,
$$\mathbf{q} = 3(x^2 + 1) + 0(x^2 - 1) + 4(2x - 1) = 3x^2 + 8x - 1.$$

(c) With $S = \left\{\begin{bmatrix} 3 & 6 \\ 3 & -6 \end{bmatrix}, \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}, \begin{bmatrix} 0 & -8 \\ -12 & -4 \end{bmatrix}, \begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix}\right\}$,
$$B = -8\begin{bmatrix} 3 & 6 \\ 3 & -6 \end{bmatrix} + 7\begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix} + 6\begin{bmatrix} 0 & -8 \\ -12 & -4 \end{bmatrix} + 3\begin{bmatrix} 1 & 0 \\ -1 & 2 \end{bmatrix} = \begin{bmatrix} -21 & -103 \\ -106 & 30 \end{bmatrix}.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A24): 27. (a) $(20, 17, 2)$ (b) $3x^2 + 8x - 1$ (c) $\begin{bmatrix} -21 & -103 \\ -106 & 30 \end{bmatrix}$
