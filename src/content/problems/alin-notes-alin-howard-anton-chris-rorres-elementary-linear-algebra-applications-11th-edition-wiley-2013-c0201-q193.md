---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q193"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 193
question_label: "1"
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

Consider the bases $B = \{\mathbf{u}_1, \mathbf{u}_2\}$ and $B' = \{\mathbf{u}_1', \mathbf{u}_2'\}$ for $\mathbb{R}^2$, where
$$\mathbf{u}_1 = \begin{bmatrix} 2 \\ 2 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 4 \\ -1 \end{bmatrix}, \quad \mathbf{u}_1' = \begin{bmatrix} 1 \\ 3 \end{bmatrix}, \quad \mathbf{u}_2' = \begin{bmatrix} -1 \\ -1 \end{bmatrix}$$

(a) Find the transition matrix from $B'$ to $B$.

(b) Find the transition matrix from $B$ to $B'$.

(c) Compute the coordinate vector $[\mathbf{w}]_B$, where $\mathbf{w} = \begin{bmatrix} 3 \\ -5 \end{bmatrix}$, and use (12) to compute $[\mathbf{w}]_{B'}$.

(d) Check your work by computing $[\mathbf{w}]_{B'}$ directly.

## Hint

The columns of $P_{B' \to B}$ are the coordinate vectors of the $B'$ vectors relative to $B$. Then $P_{B \to B'} = P_{B' \to B}^{-1}$.

## Solution

(a) Solve $\mathbf{u}_1' = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ and $\mathbf{u}_2' = d_1\mathbf{u}_1 + d_2\mathbf{u}_2$:
$$(1,3) = \tfrac{13}{10}(2,2) - \tfrac{2}{5}(4,-1), \qquad (-1,-1) = -\tfrac{1}{2}(2,2) + 0(4,-1).$$
Hence
$$P_{B' \to B} = \begin{bmatrix} 13/10 & -1/2 \\ -2/5 & 0 \end{bmatrix}.$$

(b) Inverting,
$$P_{B \to B'} = \begin{bmatrix} 0 & -5/2 \\ -2 & -13/2 \end{bmatrix}.$$

(c) Solving $\mathbf{w} = c_1\mathbf{u}_1 + c_2\mathbf{u}_2$ gives $[\mathbf{w}]_B = (-17/10, 8/5)^T$. Then (12) gives
$$[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B = \begin{bmatrix} 0 & -5/2 \\ -2 & -13/2 \end{bmatrix}\begin{bmatrix} -17/10 \\ 8/5 \end{bmatrix} = \begin{bmatrix} -4 \\ -7 \end{bmatrix}.$$

(d) Directly, $(3,-5) = -4(1,3) - 7(-1,-1)$, so $[\mathbf{w}]_{B'} = (-4, -7)^T$, which agrees.

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 1. (a) $\begin{bmatrix} 13/10 & -1/2 \\ -2/5 & 0 \end{bmatrix}$ (b) $\begin{bmatrix} 0 & -5/2 \\ -2 & -13/2 \end{bmatrix}$ (c) $[\mathbf{w}]_B = \begin{bmatrix} -17/10 \\ 8/5 \end{bmatrix}$, $[\mathbf{w}]_{B'} = \begin{bmatrix} -4 \\ -7 \end{bmatrix}$
