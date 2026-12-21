---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q75"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 28
question_label: "28"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs

28. Prove that the characteristic equation of a $2\times 2$ matrix $A$ can be expressed as $\lambda^2-\operatorname{tr}(A)\lambda+\det(A)=0$, where $\operatorname{tr}(A)$ is the trace of $A$.

## Hint

Write $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ and expand $\det(\lambda I-A)$.

## Solution

Let $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$. By definition $\operatorname{tr}(A)=a+d$ and $\det(A)=ad-bc$. Then

$$\lambda I-A=\begin{bmatrix}\lambda-a&-b\\-c&\lambda-d\end{bmatrix},$$

so

$$\det(\lambda I-A)=(\lambda-a)(\lambda-d)-(-b)(-c)=\lambda^2-(a+d)\lambda+ad-bc.$$

Substituting the trace and the determinant,

$$\det(\lambda I-A)=\lambda^2-\operatorname{tr}(A)\lambda+\det(A).$$

Therefore the characteristic equation $\det(\lambda I-A)=0$ is

$$\lambda^2-\operatorname{tr}(A)\lambda+\det(A)=0.$$
