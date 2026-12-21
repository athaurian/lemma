---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-q63"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.16 (Age-Specific Population Growth)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0651-ex1016"
question_number: 9
question_label: "9"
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

(For readers who have read Sections 10.1-10.3) Prove Theorem 10.16.2. [Hint: Write $\lambda_k=re^{i\theta}$, substitute into (7), take the real parts of both sides, and show that $r\le\lambda_1$.]

## Hint

Equation (7) says $q(\lambda_k)=1$. Taking real parts and using $\operatorname{Re}(\lambda_k^{-m})\le r^{-m}$ gives $1\le q(r)$, and $q$ is decreasing.

## Solution

Theorem 10.16.2: if $\lambda_1$ is the unique positive eigenvalue of a Leslie matrix $L$ and $\lambda_k$ is any other real or complex eigenvalue, then $|\lambda_k|\le\lambda_1$.

Write $\lambda_k=re^{i\theta}$ with $r=|\lambda_k|>0$. Since $\lambda_k\neq 0$ and $p(\lambda_k)=0$, Equation (7) gives $q(\lambda_k)=1$, that is
$$\sum_{m=1}^{n}\frac{a_mb_1\cdots b_{m-1}}{\lambda_k^{m}}=1.$$
Taking real parts and using $\operatorname{Re}(\lambda_k^{-m})=r^{-m}\cos(m\theta)\le r^{-m}$,
$$1=\sum_{m=1}^{n}\frac{a_mb_1\cdots b_{m-1}}{r^{m}}\cos(m\theta)\le\sum_{m=1}^{n}\frac{a_mb_1\cdots b_{m-1}}{r^{m}}=q(r).$$
The function $q$ is strictly decreasing on $(0,\infty)$ and $q(\lambda_1)=1$. From $q(r)\ge 1=q(\lambda_1)$ we get $r\le\lambda_1$, as required.
