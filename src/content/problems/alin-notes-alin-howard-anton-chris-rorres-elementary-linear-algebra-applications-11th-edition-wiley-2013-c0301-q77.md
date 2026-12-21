---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q77"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 30
question_label: "30"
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
    label: "Exercise 29"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 315
    excerpt: "Use the result in Exercise 28 to show that if $A=\\begin{bmatrix}a&b\\\\c&d\\end{bmatrix}$ then the solutions of the characteristic equation of $A$ are $\\lambda=\\frac{1}{2}\\left[(a+d)\\pm\\sqrt{(a-d)^2+4bc}\\right]$."
has_diagram: false
---

## Problem

30. Let $A$ be the matrix in Exercise 29. Show that if $b\ne 0$, then

$$x_1=\begin{bmatrix}-b\\a-\lambda_1\end{bmatrix}\quad\text{and}\quad x_2=\begin{bmatrix}-b\\a-\lambda_2\end{bmatrix}$$

are eigenvectors of $A$ that correspond, respectively, to the eigenvalues

$$\lambda_1=\tfrac12\left[(a+d)+\sqrt{(a-d)^2+4bc}\right]$$

and

$$\lambda_2=\tfrac12\left[(a+d)-\sqrt{(a-d)^2+4bc}\right].$$

## Hint

Substitute $x_1$ into $(A-\lambda_1I)x=0$ and use the characteristic equation $(a-\lambda)(d-\lambda)=bc$.

## Solution

Let $A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$ and let $\lambda$ be either $\lambda_1$ or $\lambda_2$. By Exercise 29, $\lambda$ satisfies the characteristic equation

$$\lambda^2-(a+d)\lambda+(ad-bc)=0,$$

which can be rewritten as

$$(a-\lambda)(d-\lambda)=bc.$$

Now

$$(A-\lambda I)x=\begin{bmatrix}a-\lambda&b\\c&d-\lambda\end{bmatrix}\begin{bmatrix}-b\\a-\lambda\end{bmatrix}=\begin{bmatrix}-b(a-\lambda)+b(a-\lambda)\\-bc+(d-\lambda)(a-\lambda)\end{bmatrix}=\begin{bmatrix}0\\-bc+bc\end{bmatrix}=\begin{bmatrix}0\\0\end{bmatrix}.$$

So $x$ is in the null space of $A-\lambda I$, that is, $x$ is an eigenvector for $\lambda$, provided $x\ne 0$. When $b\ne 0$ the first component $-b$ is nonzero, so $x_1=\begin{bmatrix}-b\\a-\lambda_1\end{bmatrix}$ and $x_2=\begin{bmatrix}-b\\a-\lambda_2\end{bmatrix}$ are indeed nonzero. Therefore $x_1$ corresponds to $\lambda_1$ and $x_2$ corresponds to $\lambda_2$.
