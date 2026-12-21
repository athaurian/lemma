---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q41"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es14"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q41.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 65)"
rubric_files: []
has_diagram: false
---

## Problem

In Exercises 1-2, verify that the following matrices and scalars satisfy the stated properties of Theorem 1.4.1.
$$A=\begin{bmatrix}3&-1\\2&4\end{bmatrix},\quad B=\begin{bmatrix}0&2\\1&-4\end{bmatrix},\quad C=\begin{bmatrix}4&1\\-3&-2\end{bmatrix},\quad a=4,\quad b=-7$$

2. (a) $a(BC)=(aB)C=B(aC)$
(b) $A(B-C)=AB-AC$
(c) $(B+C)A=BA+CA$
(d) $a(bC)=(ab)C$

## Hint

Scale first or multiply first, then compare the three results entrywise.

## Solution

(a) $BC=\begin{bmatrix}-6&-4\\16&9\end{bmatrix}$, so $a(BC)=\begin{bmatrix}-24&-16\\64&36\end{bmatrix}$. Also $aB=\begin{bmatrix}0&8\\4&-16\end{bmatrix}$ gives $(aB)C=\begin{bmatrix}-24&-16\\64&36\end{bmatrix}$, and $aC=\begin{bmatrix}16&4\\-12&-8\end{bmatrix}$ gives $B(aC)=\begin{bmatrix}-24&-16\\64&36\end{bmatrix}$.

(b) $B-C=\begin{bmatrix}-4&1\\4&-2\end{bmatrix}$, so $A(B-C)=\begin{bmatrix}-16&5\\8&-6\end{bmatrix}$. And $AB-AC=\begin{bmatrix}-1&10\\4&-12\end{bmatrix}-\begin{bmatrix}15&5\\-4&-6\end{bmatrix}=\begin{bmatrix}-16&5\\8&-6\end{bmatrix}$.

(c) $(B+C)A=\begin{bmatrix}18&8\\-18&-22\end{bmatrix}$, and $BA+CA=\begin{bmatrix}4&8\\-5&-17\end{bmatrix}+\begin{bmatrix}14&0\\-13&-5\end{bmatrix}=\begin{bmatrix}18&8\\-18&-22\end{bmatrix}$.

(d) $ab=-28$, so $a(bC)=-28C=\begin{bmatrix}-112&-28\\84&56\end{bmatrix}=(ab)C$.
