---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q199"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 199
question_label: "7"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 235)"
rubric_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. A25, Answers to Exercises)"
has_diagram: false
---

## Problem

Let $B_1 = \{\mathbf{u}_1, \mathbf{u}_2\}$ and $B_2 = \{\mathbf{v}_1, \mathbf{v}_2\}$ be the bases for $\mathbb{R}^2$ in which $\mathbf{u}_1 = (1, 2)$, $\mathbf{u}_2 = (2, 3)$, $\mathbf{v}_1 = (1, 3)$, and $\mathbf{v}_2 = (1, 4)$.

(a) Use Formula (14) to find the transition matrix $P_{B_2 \to B_1}$.

(b) Use Formula (14) to find the transition matrix $P_{B_1 \to B_2}$.

(c) Confirm that $P_{B_2 \to B_1}$ and $P_{B_1 \to B_2}$ are inverses of one another.

(d) Let $\mathbf{w} = (0, 1)$. Find $[\mathbf{w}]_{B_1}$ and then use the matrix $P_{B_1 \to B_2}$ to compute $[\mathbf{w}]_{B_2}$ from $[\mathbf{w}]_{B_1}$.

(e) Let $\mathbf{w} = (2, 5)$. Find $[\mathbf{w}]_{B_2}$ and then use the matrix $P_{B_2 \to B_1}$ to compute $[\mathbf{w}]_{B_1}$ from $[\mathbf{w}]_{B_2}$.

## Hint

Formula (14): $[\,$new basis$\,|\,$old basis$\,] \to [I\,|\,P]$.

## Solution

(a) Reducing $[B_2 | B_1]$ gives
$$P_{B_2 \to B_1} = \begin{bmatrix} 3 & 5 \\ -1 & -2 \end{bmatrix}.$$

(b) Reducing $[B_1 | B_2]$ gives
$$P_{B_1 \to B_2} = \begin{bmatrix} 2 & 5 \\ -1 & -3 \end{bmatrix}.$$

(c) Indeed
$$\begin{bmatrix} 3 & 5 \\ -1 & -2 \end{bmatrix}\begin{bmatrix} 2 & 5 \\ -1 & -3 \end{bmatrix} = \begin{bmatrix} 1 & 0 \\ 0 & 1 \end{bmatrix}.$$

(d) For $\mathbf{w} = (0,1)$, $[\mathbf{w}]_{B_1} = (2, -1)^T$, and
$$[\mathbf{w}]_{B_2} = P_{B_1 \to B_2}\begin{bmatrix} 2 \\ -1 \end{bmatrix} = \begin{bmatrix} -1 \\ 1 \end{bmatrix}.$$

(e) For $\mathbf{w} = (2,5)$, $[\mathbf{w}]_{B_2} = (3, -1)^T$, and
$$[\mathbf{w}]_{B_1} = P_{B_2 \to B_1}\begin{bmatrix} 3 \\ -1 \end{bmatrix} = \begin{bmatrix} 4 \\ -1 \end{bmatrix}.$$

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 7. (a) $\begin{bmatrix} 3 & 5 \\ -1 & -2 \end{bmatrix}$ (b) $\begin{bmatrix} 2 & 5 \\ -1 & -3 \end{bmatrix}$
