---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q38"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 38
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-anton-elementary-linear-algebra-12th-c0051-q38.py"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 53)"
rubric_files: []
references:
  - kind: example
    label: "Example 5, Section 1.3"
    source: "textbooks/alin/anton_elementary_linear_algebra_12th.pdf"
    page: 43
    excerpt: "Consider the matrices $A=\\begin{bmatrix}1&2&4\\\\2&6&0\\end{bmatrix}$, $B=\\begin{bmatrix}4&1&4&3\\\\0&-1&3&1\\\\2&7&5&2\\end{bmatrix}$."
has_diagram: false
---

## Problem

T1. (a) Compute the product $AB$ of the matrices in Example 5, and compare your answer to that in the text.

(b) Use your technology utility to extract the columns of $A$ and the rows of $B$, and then calculate the product $AB$ by a column-row expansion.

## Hint

Multiply rows of $A$ by columns of $B$, then check the same result as a sum of outer products.

## Solution

With $A=\begin{bmatrix}1&2&4\\2&6&0\end{bmatrix}$ and $B=\begin{bmatrix}4&1&4&3\\0&-1&3&1\\2&7&5&2\end{bmatrix}$,
$$AB=\begin{bmatrix}12&27&30&13\\8&-4&26&12\end{bmatrix},$$
which matches the product computed in the text.

By column-row expansion,
$$AB=\begin{bmatrix}1\\2\end{bmatrix}\begin{bmatrix}4&1&4&3\end{bmatrix}+\begin{bmatrix}2\\6\end{bmatrix}\begin{bmatrix}0&-1&3&1\end{bmatrix}+\begin{bmatrix}4\\0\end{bmatrix}\begin{bmatrix}2&7&5&2\end{bmatrix},$$
which gives $\begin{bmatrix}4&1&4&3\\8&2&8&6\end{bmatrix}+\begin{bmatrix}0&-2&6&2\\0&-6&18&6\end{bmatrix}+\begin{bmatrix}8&28&20&8\\0&0&0&0\end{bmatrix}=\begin{bmatrix}12&27&30&13\\8&-4&26&12\end{bmatrix}$.
