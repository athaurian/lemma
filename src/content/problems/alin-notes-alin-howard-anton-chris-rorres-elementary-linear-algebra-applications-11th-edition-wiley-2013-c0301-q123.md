---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q123"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 34
question_label: "34"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

34. If $P$ is a fixed $n\times n$ matrix, then the similarity transformation
$$A\to P^{-1}AP$$
can be viewed as an operator $S_P(A)=P^{-1}AP$ on the vector space $M_{nn}$ of $n\times n$ matrices.

(a) Show that $S_P$ is a linear operator.

(b) Find the kernel of $S_P$.

(c) Find the rank of $S_P$.

## Hint

Use the distributivity of matrix multiplication over addition. For the kernel, remember that $P^{-1}AP=0$ can be multiplied on the left and right by $P$ and $P^{-1}$.

## Solution

Here $P$ is invertible, since $P^{-1}$ appears in the definition.

(a) For $A,B\in M_{nn}$ and a scalar $c$,
$$S_P(A+B)=P^{-1}(A+B)P=P^{-1}AP+P^{-1}BP=S_P(A)+S_P(B),$$
and
$$S_P(cA)=P^{-1}(cA)P=c\,P^{-1}AP=c\,S_P(A).$$
So $S_P$ is a linear operator on $M_{nn}$.

(b) If $S_P(A)=0$, then $P^{-1}AP=0$, and multiplying on the left by $P$ and on the right by $P^{-1}$ gives $A=P\,0\,P^{-1}=0$. Conversely $S_P(0)=0$. Hence
$$\ker S_P=\{0_{n\times n}\}.$$

(c) The dimension of $M_{nn}$ is $n^2$. By the rank-nullity theorem, $\text{rank}(S_P)=n^2-\dim\ker S_P=n^2-0=n^2$. Equivalently, $S_P$ is invertible with inverse $S_{P^{-1}}$, so it is an isomorphism of $M_{nn}$ onto itself.
