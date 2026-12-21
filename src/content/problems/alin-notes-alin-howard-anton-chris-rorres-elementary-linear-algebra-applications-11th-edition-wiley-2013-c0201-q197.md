---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q197"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 197
question_label: "5"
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

Let $V$ be the space spanned by $\mathbf{f}_1 = \sin x$ and $\mathbf{f}_2 = \cos x$.

(a) Show that $\mathbf{g}_1 = 2\sin x + \cos x$ and $\mathbf{g}_2 = 3\cos x$ form a basis for $V$.

(b) Find the transition matrix from $B' = \{\mathbf{g}_1, \mathbf{g}_2\}$ to $B = \{\mathbf{f}_1, \mathbf{f}_2\}$.

(c) Find the transition matrix from $B$ to $B'$.

(d) Compute the coordinate vector $[\mathbf{h}]_B$, where $\mathbf{h} = 2\sin x - 5\cos x$, and use (12) to obtain $[\mathbf{h}]_{B'}$.

(e) Check your work by computing $[\mathbf{h}]_{B'}$ directly.

## Hint

Work with coefficient pairs relative to $(\sin x, \cos x)$: $\mathbf{g}_1 = (2,1)$ and $\mathbf{g}_2 = (0,3)$.

## Solution

(a) The coefficient vectors of $\mathbf{g}_1, \mathbf{g}_2$ relative to $B$ are $(2,1)$ and $(0,3)$. Their determinant is $6 \neq 0$, so they are linearly independent. Since $V$ has dimension 2, they form a basis.

(b) The columns are the $B$-coordinates of the $B'$ vectors:
$$P_{B' \to B} = \begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}.$$

(c) Inverting,
$$P_{B \to B'} = \begin{bmatrix} 1/2 & 0 \\ -1/6 & 1/3 \end{bmatrix}.$$

(d) $[\mathbf{h}]_B = (2, -5)^T$, so
$$[\mathbf{h}]_{B'} = P_{B \to B'}\begin{bmatrix} 2 \\ -5 \end{bmatrix} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}.$$

(e) Directly, $\mathbf{h} = \mathbf{g}_1 - 2\mathbf{g}_2$, since $(2\sin x + \cos x) - 2(3\cos x) = 2\sin x - 5\cos x$. So $[\mathbf{h}]_{B'} = (1, -2)^T$, which agrees.

## Rubric Notes

Official answer (Answers to Exercises, p. A25): 5. (b) $\begin{bmatrix} 2 & 0 \\ 1 & 3 \end{bmatrix}$ (c) $\begin{bmatrix} 1/2 & 0 \\ -1/6 & 1/3 \end{bmatrix}$ (d) $[\mathbf{h}]_{B'} = \begin{bmatrix} 1 \\ -2 \end{bmatrix}$
