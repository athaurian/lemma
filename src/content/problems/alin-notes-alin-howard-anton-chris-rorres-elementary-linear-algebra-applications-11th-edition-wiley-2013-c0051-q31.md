---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q31"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 38
question_label: "T1"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q31.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 53 / book p. 39)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Compute the product $AB$ of the matrices in Example 5, and compare your answer to that in the text.

(b) Use your technology utility to extract the columns of $A$ and the rows of $B$, and then calculate the product $AB$ by a column-row expansion.

## Hint

In Example 5, $A=\begin{bmatrix}1&2&4\\2&6&0\end{bmatrix}$ and $B=\begin{bmatrix}4&1&4&3\\0&-1&3&1\\2&7&5&2\end{bmatrix}$.

## Solution

(a) Direct multiplication gives
$$AB=\begin{bmatrix}1&2&4\\2&6&0\end{bmatrix}\begin{bmatrix}4&1&4&3\\0&-1&3&1\\2&7&5&2\end{bmatrix}=\begin{bmatrix}12&27&30&13\\8&-4&26&12\end{bmatrix},$$
which agrees with the text.

(b) The columns of $A$ are $c_1=\begin{bmatrix}1\\2\end{bmatrix}$, $c_2=\begin{bmatrix}2\\6\end{bmatrix}$, $c_3=\begin{bmatrix}4\\0\end{bmatrix}$ and the rows of $B$ are $\mathbf{r}_1=\begin{bmatrix}4&1&4&3\end{bmatrix}$, $\mathbf{r}_2=\begin{bmatrix}0&-1&3&1\end{bmatrix}$, $\mathbf{r}_3=\begin{bmatrix}2&7&5&2\end{bmatrix}$. Then
$$AB=c_1\mathbf{r}_1+c_2\mathbf{r}_2+c_3\mathbf{r}_3=\begin{bmatrix}4&1&4&3\\8&2&8&6\end{bmatrix}+\begin{bmatrix}0&-2&6&2\\0&-6&18&6\end{bmatrix}+\begin{bmatrix}8&28&20&8\\0&0&0&0\end{bmatrix}=\begin{bmatrix}12&27&30&13\\8&-4&26&12\end{bmatrix}.$$
