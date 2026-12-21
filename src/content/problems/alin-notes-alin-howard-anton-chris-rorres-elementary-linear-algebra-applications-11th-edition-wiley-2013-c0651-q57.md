---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q57"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 696 / book p. 682)"
rubric_files: []
---

## Problem

(a) Show that the positive eigenvalue $\lambda_1$ of a Leslie matrix is always simple. Recall that a root $\lambda_0$ of a polynomial $q(\lambda)$ is simple if and only if $q'(\lambda_0)\neq 0$.

(b) Show that the eigenspace corresponding to $\lambda_1$ has dimension 1.

## Hint

Use $p(\lambda)=\lambda^{n}(1-q(\lambda))$ and the fact that $q$ is strictly decreasing on $\lambda>0$.

## Solution

(a) On $\lambda>0$,
$$q(\lambda)=\frac{a_1}{\lambda}+\frac{a_2b_1}{\lambda^{2}}+\cdots+\frac{a_nb_1\cdots b_{n-1}}{\lambda^{n}}$$
is a sum of nonincreasing terms, at least one of which is positive and strictly decreasing, so $q'( \lambda)<0$ there. The positive eigenvalue satisfies $q(\lambda_1)=1$, and with $p(\lambda)=\lambda^{n}(1-q(\lambda))$,
$$p'(\lambda_1)=n\lambda_1^{n-1}(1-q(\lambda_1))-\lambda_1^{n}q'(\lambda_1)=-\lambda_1^{n}q'(\lambda_1)\neq 0.$$
So $\lambda_1$ is a simple root.

(b) The algebraic multiplicity of $\lambda_1$ is $1$ by part (a). The geometric multiplicity satisfies $1\le\dim(\text{eigenspace})\le\text{algebraic multiplicity}=1$, so the eigenspace has dimension $1$.
