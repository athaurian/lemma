---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q58"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files: []
---

## Problem

Show that the right side of Equation (10) is $c\mathbf{x}_1$, where $c$ is the first entry of the column vector $P^{-1}\mathbf{x}^{(0)}$.

## Hint

Multiplying $P$ by $\operatorname{diag}(1,0,\ldots,0)$ keeps only the first column of $P$.

## Solution

Equation (10) is
$$\lim_{k\to\infty}\frac{1}{\lambda_1^{k}}\mathbf{x}^{(k)}=P\begin{bmatrix} 1 & 0 & \cdots & 0 \\ 0 & 0 & \cdots & 0 \\ \vdots & \vdots & & \vdots \\ 0 & 0 & \cdots & 0 \end{bmatrix}P^{-1}\mathbf{x}^{(0)}.$$
Let $\mathbf{y}=P^{-1}\mathbf{x}^{(0)}$. The matrix $\operatorname{diag}(1,0,\ldots,0)$ applied to $\mathbf{y}$ keeps only its first entry, so it gives $(y_1,0,\ldots,0)^{T}$, and multiplying by $P=[\mathbf{x}_1\mid\mathbf{x}_2\mid\cdots\mid\mathbf{x}_n]$ gives
$$P\begin{bmatrix} y_1 \\ 0 \\ \vdots \\ 0 \end{bmatrix}=y_1\mathbf{x}_1.$$
So the right side is $c\mathbf{x}_1$ with $c=y_1$, the first entry of $P^{-1}\mathbf{x}^{(0)}$.
