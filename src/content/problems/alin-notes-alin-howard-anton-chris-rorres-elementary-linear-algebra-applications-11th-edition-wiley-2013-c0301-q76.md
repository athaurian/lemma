---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q76"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 29
question_label: "29"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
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

29. Use the result in Exercise 28 to show that if

$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$$

then the solutions of the characteristic equation of $A$ are

$$\lambda=\tfrac12\left[(a+d)\pm\sqrt{(a-d)^2+4bc}\right].$$

Use this result to show that $A$ has

(a) two distinct real eigenvalues if $(a-d)^2+4bc>0$.
(b) two repeated real eigenvalues if $(a-d)^2+4bc=0$.
(c) complex conjugate eigenvalues if $(a-d)^2+4bc<0$.

## Hint

Apply the quadratic formula to $\lambda^2-\operatorname{tr}(A)\lambda+\det(A)=0$ and simplify the discriminant.

## Solution

By Exercise 28 the characteristic equation is

$$\lambda^2-(a+d)\lambda+(ad-bc)=0.$$

The quadratic formula gives

$$\lambda=\frac{(a+d)\pm\sqrt{(a+d)^2-4(ad-bc)}}{2}.$$

The expression under the radical simplifies to

$$(a+d)^2-4ad+4bc=a^2+2ad+d^2-4ad+4bc=(a-d)^2+4bc,$$

so

$$\lambda=\tfrac12\left[(a+d)\pm\sqrt{(a-d)^2+4bc}\right].$$

(a) If $(a-d)^2+4bc>0$, the square root is a positive real number, so the two values $\tfrac12[(a+d)+\sqrt{\cdot}]$ and $\tfrac12[(a+d)-\sqrt{\cdot}]$ are distinct real numbers.

(b) If $(a-d)^2+4bc=0$, both values equal $\tfrac12(a+d)$, so the eigenvalue is repeated.

(c) If $(a-d)^2+4bc<0$, then $\sqrt{(a-d)^2+4bc}=\pm i\sqrt{4bc-(a-d)^2}$ is purely imaginary and nonzero, so the two eigenvalues are $\tfrac12(a+d)\pm i\tfrac12\sqrt{4bc-(a-d)^2}$, a pair of complex conjugates.
