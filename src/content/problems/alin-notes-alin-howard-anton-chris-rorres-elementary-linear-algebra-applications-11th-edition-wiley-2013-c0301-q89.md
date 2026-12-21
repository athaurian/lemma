---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q89"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 42
question_label: "T2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q89.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 316 / book p. 302)"
rubric_files: []
references:
  - kind: problem
    label: "Exercise 28"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 315
    excerpt: "Prove that the characteristic equation of a $2\\times 2$ matrix $A$ can be expressed as $\\lambda^2-\\operatorname{tr}(A)\\lambda+\\det(A)=0$, where $\\operatorname{tr}(A)$ is the trace of $A$."
has_diagram: false
---

## Problem

T2. The Cayley–Hamilton Theorem states that every square matrix satisfies its characteristic equation; that is, if $A$ is an $n\times n$ matrix whose characteristic equation is

$$\lambda^n+c_1\lambda^{n-1}+\cdots+c_n=0$$

then

$$A^n+c_1A^{n-1}+\cdots+c_nI=0.$$

(a) Verify the Cayley–Hamilton Theorem for the matrix

$$A=\begin{bmatrix}0&1&0\\0&0&1\\2&-5&4\end{bmatrix}$$

(b) Use the result in Exercise 28 to prove the Cayley–Hamilton Theorem for $2\times 2$ matrices.

## Hint

For (a) compute the characteristic polynomial and substitute $A$. For (b) write $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ and compare $A^2$ with $\operatorname{tr}(A)A-\det(A)I$.

## Solution

(a) For $A=\begin{bmatrix}0&1&0\\0&0&1\\2&-5&4\end{bmatrix}$,

$$\det(\lambda I-A)=\begin{vmatrix}\lambda&-1&0\\0&\lambda&-1\\-2&5&\lambda-4\end{vmatrix}=\lambda^3-4\lambda^2+5\lambda-2.$$

Direct computation gives

$$A^2=\begin{bmatrix}0&0&1\\2&-5&4\\8&-18&11\end{bmatrix},\qquad A^3=\begin{bmatrix}2&-5&4\\8&-18&11\\22&-47&26\end{bmatrix}.$$

Hence

$$A^3-4A^2+5A-2I=\begin{bmatrix}2&-5&4\\8&-18&11\\22&-47&26\end{bmatrix}-\begin{bmatrix}0&0&4\\8&-20&16\\32&-72&44\end{bmatrix}+\begin{bmatrix}0&5&0\\0&0&5\\10&-25&20\end{bmatrix}-\begin{bmatrix}2&0&0\\0&2&0\\0&0&2\end{bmatrix}=\begin{bmatrix}0&0&0\\0&0&0\\0&0&0\end{bmatrix},$$

so $A$ satisfies its characteristic equation.

(b) Let $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$. By Exercise 28,

$$p(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det(A)=\lambda^2-(a+d)\lambda+(ad-bc).$$

Now

$$A^2=\begin{bmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{bmatrix},$$

so

$$A^2-(a+d)A+(ad-bc)I=\begin{bmatrix}a^2+bc-(a+d)a+ad-bc&b(a+d)-(a+d)b\\c(a+d)-(a+d)c&d^2+bc-(a+d)d+ad-bc\end{bmatrix}.$$

Each entry is zero: for example the $(1,1)$ entry is $a^2+bc-a^2-ad+ad-bc=0$, and the $(2,2)$ entry is $d^2+bc-d^2-ad+ad-bc=0$. Therefore

$$A^2-\operatorname{tr}(A)A+\det(A)I=0,$$

which is exactly the Cayley–Hamilton Theorem for $2\times 2$ matrices.
