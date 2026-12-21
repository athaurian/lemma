---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q128"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 39
question_label: "39"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Proofs

39. Let $A$ be an $n\times n$ matrix, and let $q(A)$ be the matrix
$$q(A)=a_nA^n+a_{n-1}A^{n-1}+\cdots+a_1A+a_0I_n.$$

(a) Prove that if $B=P^{-1}AP$, then $q(B)=P^{-1}q(A)P$.

(b) Prove that if $A$ is diagonalizable, then so is $q(A)$.

## Hint

For (a), first show that $B^j=P^{-1}A^jP$ for every $j\ge 0$. For (b), apply (a) to $B=D$ diagonal.

## Solution

(a) If $B=P^{-1}AP$, then by induction
$$B^j=(P^{-1}AP)^j=P^{-1}A^jP$$
for every $j\ge 0$ (with $B^0=A^0=I_n$). Hence
$$q(B)=\sum_{j=0}^{n}a_jB^j=\sum_{j=0}^{n}a_jP^{-1}A^jP=P^{-1}\left(\sum_{j=0}^{n}a_jA^j\right)P=P^{-1}q(A)P.$$

(b) If $A$ is diagonalizable, then $A=PDP^{-1}$ with $D$ diagonal. By part (a) applied to $B=D$,
$$q(A)=P\,q(D)\,P^{-1}.$$
If $D=\text{diag}(d_1,\dots,d_n)$, then $q(D)=\text{diag}(q(d_1),\dots,q(d_n))$ is diagonal. Therefore $q(A)$ is similar to a diagonal matrix, so $q(A)$ is diagonalizable.
