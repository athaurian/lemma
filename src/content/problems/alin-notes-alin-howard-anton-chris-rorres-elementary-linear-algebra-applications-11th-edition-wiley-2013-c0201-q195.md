---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q195"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 195
question_label: "3"
language: "en"
topics:
  - "vector-spaces"
difficulty: 3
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

Consider the bases $B = \{\mathbf{u}_1, \mathbf{u}_2, \mathbf{u}_3\}$ and $B' = \{\mathbf{u}_1', \mathbf{u}_2', \mathbf{u}_3'\}$ for $\mathbb{R}^3$, where
$$\mathbf{u}_1 = \begin{bmatrix} 2 \\ 1 \\ 1 \end{bmatrix}, \quad \mathbf{u}_2 = \begin{bmatrix} 2 \\ -1 \\ 1 \end{bmatrix}, \quad \mathbf{u}_3 = \begin{bmatrix} 1 \\ 2 \\ 1 \end{bmatrix}$$
$$\mathbf{u}_1' = \begin{bmatrix} 3 \\ 1 \\ -5 \end{bmatrix}, \quad \mathbf{u}_2' = \begin{bmatrix} 1 \\ 1 \\ -3 \end{bmatrix}, \quad \mathbf{u}_3' = \begin{bmatrix} -1 \\ 0 \\ 2 \end{bmatrix}$$

(a) Find the transition matrix $B$ to $B'$.

(b) Compute the coordinate vector $[\mathbf{w}]_B$, where $\mathbf{w} = \begin{bmatrix} -5 \\ 8 \\ -5 \end{bmatrix}$, and use (12) to compute $[\mathbf{w}]_{B'}$.

(c) Check your work by computing $[\mathbf{w}]_{B'}$ directly.

## Hint

Build the matrices $U = [\mathbf{u}_1|\mathbf{u}_2|\mathbf{u}_3]$ and $U' = [\mathbf{u}_1'|\mathbf{u}_2'|\mathbf{u}_3']$. Then $P_{B \to B'} = (U')^{-1}U$.

## Solution

(a) With $U = [\mathbf{u}_1|\mathbf{u}_2|\mathbf{u}_3]$ and $U' = [\mathbf{u}_1'|\mathbf{u}_2'|\mathbf{u}_3']$, the transition matrix is $P_{B \to B'} = (U')^{-1}U$:
$$P_{B \to B'} = \begin{bmatrix} 3 & 2 & 5/2 \\ -2 & -3 & -1/2 \\ 5 & 1 & 6 \end{bmatrix}.$$

(b) Solving $U[\mathbf{w}]_B = \mathbf{w}$ gives $[\mathbf{w}]_B = (9, -9, -5)^T$. Then
$$[\mathbf{w}]_{B'} = P_{B \to B'}[\mathbf{w}]_B = \begin{bmatrix} -7/2 \\ 23/2 \\ 6 \end{bmatrix}.$$

(c) Directly, $\mathbf{w} = -\tfrac{7}{2}\mathbf{u}_1' + \tfrac{23}{2}\mathbf{u}_2' + 6\mathbf{u}_3'$, which agrees.

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 3. (a) $\begin{bmatrix} 3 & 2 & 5/2 \\ -2 & -3 & -1/2 \\ 5 & 1 & 6 \end{bmatrix}$ (b) $[\mathbf{w}]_{B'} = \begin{bmatrix} -7/2 \\ 23/2 \\ 6 \end{bmatrix}$
