---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q78"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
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

31. Use the result of Exercise 28 to prove that if

$$p(\lambda)=\lambda^2+c_1\lambda+c_2$$

is the characteristic polynomial of a $2\times 2$ matrix, then

$$p(A)=A^2+c_1A+c_2I=0.$$

(Stated informally, $A$ satisfies its characteristic equation. This result is true as well for $n\times n$ matrices.)

## Hint

Identify $c_1=-\operatorname{tr}(A)$ and $c_2=\det(A)$, then compute $A^2$ directly.

## Solution

By Exercise 28, $p(\lambda)=\lambda^2-\operatorname{tr}(A)\lambda+\det(A)$, so $c_1=-\operatorname{tr}(A)$ and $c_2=\det(A)$.

Write $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$, so $\operatorname{tr}(A)=a+d$ and $\det(A)=ad-bc$. Then

$$A^2=\begin{bmatrix}a&b\\c&d\end{bmatrix}\begin{bmatrix}a&b\\c&d\end{bmatrix}=\begin{bmatrix}a^2+bc&b(a+d)\\c(a+d)&d^2+bc\end{bmatrix}.$$

Therefore

$$p(A)=A^2-(a+d)A+(ad-bc)I.$$

Compute the four entries.

- $(1,1)$: $a^2+bc-(a+d)a+(ad-bc)=a^2+bc-a^2-ad+ad-bc=0$.
- $(1,2)$: $b(a+d)-(a+d)b=0$.
- $(2,1)$: $c(a+d)-(a+d)c=0$.
- $(2,2)$: $d^2+bc-(a+d)d+(ad-bc)=d^2+bc-d^2-ad+ad-bc=0$.

Every entry is zero, so $p(A)=A^2+c_1A+c_2I=0$.
