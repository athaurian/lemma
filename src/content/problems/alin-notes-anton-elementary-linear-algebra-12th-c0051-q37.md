---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0051-q37"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.3, Exercise Set 1.3"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0051-es13"
question_number: 37
question_label: "TF"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (p. 53)"
rubric_files: []
has_diagram: false
---

## Problem

TF. In parts (a)-(o) determine whether the statement is true or false, and justify your answer.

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

Check each claim against the definitions of matrix product and transpose, and look for small counterexamples before believing a statement.

## Solution

(a) False. Every matrix has a main diagonal; here it consists of the entries $1$ and $5$.

(b) False. An $m\times n$ matrix has $m$ row vectors and $n$ column vectors.

(c) False. $\begin{bmatrix}1&1\\0&1\end{bmatrix}\begin{bmatrix}1&0\\1&1\end{bmatrix}=\begin{bmatrix}2&1\\1&1\end{bmatrix}$, while $\begin{bmatrix}1&0\\1&1\end{bmatrix}\begin{bmatrix}1&1\\0&1\end{bmatrix}=\begin{bmatrix}1&1\\1&2\end{bmatrix}$.

(d) False. The $i$th row of $AB$ is the $i$th row of $A$ times $B$.

(e) True. Transposing twice interchanges rows and columns twice, returning $A$.

(f) False. With $A=B=I_2$, $\operatorname{tr}(AB)=2$ but $\operatorname{tr}(A)\operatorname{tr}(B)=2\cdot2=4$.

(g) False. The correct identity is $(AB)^T=B^TA^T$; for $A=\begin{bmatrix}0&1\\0&0\end{bmatrix}$ and $B=\begin{bmatrix}0&0\\1&0\end{bmatrix}$, $(AB)^T=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ while $A^TB^T=\begin{bmatrix}0&0\\0&1\end{bmatrix}$.

(h) True. The diagonal entries of $A^T$ are those of $A$.

(i) True. $B^T$ is $n\times m$ and $A^T$ is $4\times6$; the product needs $m=4$ and then has size $n\times6$, so $n=2$.

(j) True. Every diagonal entry is multiplied by $c$, so the trace is too.

(k) True. Adding $C$ to both sides gives $A=B$.

(l) False. With $C=\begin{bmatrix}1&0\\0&0\end{bmatrix}$, $A=\begin{bmatrix}1&0\\0&1\end{bmatrix}$, and $B=\begin{bmatrix}1&0\\0&2\end{bmatrix}$ we have $AC=BC=\begin{bmatrix}1&0\\0&0\end{bmatrix}$ but $A\neq B$.

(m) True. $AB$ defined makes $A$ $m\times n$ and $B$ $n\times p$, while $BA$ defined forces $p=m$; the sum $AB+BA$ is defined only if $m=n$, so both are $n\times n$.

(n) True. A zero column of $B$ is multiplied by $A$ to give a zero column of $AB$.

(o) False. $B=\begin{bmatrix}0&1\\0&1\end{bmatrix}$ has a zero column and $A=\begin{bmatrix}0\\1\end{bmatrix}$ gives $BA=\begin{bmatrix}1\\1\end{bmatrix}$, with no zero column.
