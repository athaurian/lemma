---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q30"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es13"
question_number: 37
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 52 / book p. 38)"
rubric_files: []
has_diagram: false
---

## Problem

In parts (a)-(o) determine whether the statement is true or false, and justify your answer.

(a) The matrix $\begin{bmatrix}1&2&3\\4&5&6\end{bmatrix}$ has no main diagonal.

(b) An $m\times n$ matrix has $m$ column vectors and $n$ row vectors.

(c) If $A$ and $B$ are $2\times2$ matrices, then $AB=BA$.

(d) The $i$th row vector of a matrix product $AB$ can be computed by multiplying $A$ by the $i$th row vector of $B$.

(e) For every matrix $A$, it is true that $(A^T)^T=A$.

(f) If $A$ and $B$ are square matrices of the same order, then $\operatorname{tr}(AB)=\operatorname{tr}(A)\operatorname{tr}(B)$.

(g) If $A$ and $B$ are square matrices of the same order, then $(AB)^T=A^TB^T$.

(h) For every square matrix $A$, it is true that $\operatorname{tr}(A^T)=\operatorname{tr}(A)$.

(i) If $A$ is a $6\times4$ matrix and $B$ is an $m\times n$ matrix such that $B^TA^T$ is a $2\times6$ matrix, then $m=4$ and $n=2$.

(j) If $A$ is an $n\times n$ matrix and $c$ is a scalar, then $\operatorname{tr}(cA)=c\operatorname{tr}(A)$.

(k) If $A$, $B$, and $C$ are matrices of the same size such that $A-C=B-C$, then $A=B$.

(l) If $A$, $B$, and $C$ are square matrices of the same order such that $AC=BC$, then $A=B$.

(m) If $AB+BA$ is defined, then $A$ and $B$ are square matrices of the same size.

(n) If $B$ has a column of zeros, then so does $AB$ if this product is defined.

(o) If $B$ has a column of zeros, then so does $BA$ if this product is defined.

## Hint

For each false statement one counterexample is enough. For the true ones, argue from the definitions.

## Solution

(a) False. The main diagonal of a $2\times3$ matrix consists of the entries $a_{11}=1$ and $a_{22}=5$.

(b) False. It has $m$ row vectors and $n$ column vectors.

(c) False. For $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ and $B=\begin{bmatrix}0&1\\0&0\end{bmatrix}$, $AB=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ but $BA=\begin{bmatrix}0&0\\0&0\end{bmatrix}$.

(d) False. The $i$th row of $AB$ is the $i$th row of $A$ multiplied by $B$.

(e) True. Transposing interchanges rows and columns, and doing it twice restores the original matrix.

(f) False. For $A=B=I_2$, $\operatorname{tr}(AB)=2$ while $\operatorname{tr}(A)\operatorname{tr}(B)=4$.

(g) False. Theorem 1.4.8(e) gives $(AB)^T=B^TA^T$, and the two orders differ in general by (c).

(h) True. $A$ and $A^T$ have the same diagonal entries, so the same trace.

(i) True. $B^T$ is $n\times m$ and $A^T$ is $4\times6$, so $n\times m$ times $4\times6$ requires $m=4$ and the product $n\times6$ being $2\times6$ gives $n=2$.

(j) True. Each diagonal entry is multiplied by the same scalar $c$.

(k) True. Adding $C$ to both sides gives $A=B$.

(l) False. Cancellation fails in general: for $A=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $B=\begin{bmatrix}0&0\\1&0\end{bmatrix}$, $C=\begin{bmatrix}0&0\\0&1\end{bmatrix}$, both $AC$ and $BC$ are the zero matrix, but $B\neq A$.

(m) True. If $A$ is $m\times n$ and $B$ is $p\times q$, then $AB$ defined gives $n=p$ and $BA$ defined gives $q=m$. Then $AB$ is $m\times m$ and $BA$ is $n\times n$, and the sum $AB+BA$ is defined only when $m=n$, so both matrices are square of the same size.

(n) True. The $j$th column of $AB$ is $A$ times the $j$th column of $B$, so a zero column of $B$ produces a zero column of $AB$.

(o) False. $B=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ has a zero second column and $A=\begin{bmatrix}1\\1\end{bmatrix}$ gives $BA=\begin{bmatrix}1\\0\end{bmatrix}$, which has no zero column.
