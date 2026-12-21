---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q198"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 4.6 (Change of Basis)"
paper_slug: "alin-anton-11e-es46"
question_number: 198
question_label: "6"
language: "en"
topics:
  - "vector-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0201-q198.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 235)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the bases $B = \{\mathbf{p}_1, \mathbf{p}_2\}$ and $B' = \{\mathbf{q}_1, \mathbf{q}_2\}$ for $P_1$, where
$$\mathbf{p}_1 = 6 + 3x, \quad \mathbf{p}_2 = 10 + 2x, \quad \mathbf{q}_1 = 2, \quad \mathbf{q}_2 = 3 + 2x$$

(a) Find the transition matrix from $B'$ to $B$.

(b) Find the transition matrix from $B$ to $B'$.

(c) Compute the coordinate vector $[\mathbf{p}]_B$, where $\mathbf{p} = -4 + x$, and use (12) to compute $[\mathbf{p}]_{B'}$.

(d) Check your work by computing $[\mathbf{p}]_{B'}$ directly.

## Hint

Use coefficient pairs relative to $1, x$: $\mathbf{p}_1 = (6,3)$, $\mathbf{p}_2 = (10,2)$, $\mathbf{q}_1 = (2,0)$, $\mathbf{q}_2 = (3,2)$.

## Solution

(a) Expressing $\mathbf{q}_1, \mathbf{q}_2$ in $B$ gives
$$P_{B' \to B} = \begin{bmatrix} -2/9 & 7/9 \\ 1/3 & -1/6 \end{bmatrix}.$$

(b) Inverting,
$$P_{B \to B'} = \begin{bmatrix} 3/4 & 7/2 \\ 3/2 & 1 \end{bmatrix}.$$

(c) $\mathbf{p} = -4 + x = 1\mathbf{p}_1 - 1\mathbf{p}_2$, so $[\mathbf{p}]_B = (1, -1)^T$. Then
$$[\mathbf{p}]_{B'} = P_{B \to B'}\begin{bmatrix} 1 \\ -1 \end{bmatrix} = \begin{bmatrix} -11/4 \\ 1/2 \end{bmatrix}.$$

(d) Directly, $-4 + x = -\tfrac{11}{4}(2) + \tfrac{1}{2}(3 + 2x)$, which agrees.
