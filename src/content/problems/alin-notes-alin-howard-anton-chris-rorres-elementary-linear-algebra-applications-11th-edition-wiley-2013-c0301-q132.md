---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q132"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 43
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 327 / book p. 313)"
rubric_files: []
has_diagram: false
---

## Problem

Working with Technology

T1. Generate a random $4\times 4$ matrix $A$ and an invertible $4\times 4$ matrix $P$ and then confirm, as stated in Table 1, that $P^{-1}AP$ and $A$ have the same

(a) determinant.

(b) rank.

(c) nullity.

(d) trace.

(e) characteristic polynomial.

(f) eigenvalues.

## Hint

All six quantities are invariants of similarity, so compare $A$ with $B=P^{-1}AP$ using $B$ similar to $A$.

## Solution

Since $B=P^{-1}AP$ is similar to $A$, all six quantities must agree.

(a) $\det B=\det(P^{-1})\det A\det P=\det A$.

(b) and (c) Similar matrices have equal rank, and nullity is $4-\text{rank}$, so both agree.

(d) $\text{tr}(B)=\text{tr}(P^{-1}AP)=\text{tr}(A)$ by the cyclic property of the trace.

(e) $\det(\lambda I-B)=\det\big(P^{-1}(\lambda I-A)P\big)=\det(\lambda I-A)$, so the characteristic polynomials are identical.

(f) Eigenvalues are the roots of the characteristic polynomial, so they agree together with their multiplicities.

One random run: take
$$A=\begin{bmatrix}2&1&0&3\\0&-1&2&0\\1&0&0&1\\4&2&-1&0\end{bmatrix},\qquad P=\begin{bmatrix}1&0&0&0\\1&1&0&0\\0&1&1&0\\0&0&1&1\end{bmatrix},$$
where $\det P=1$. Then
$$P^{-1}AP=\begin{bmatrix}3&1&3&3\\-4&0&-1&-3\\5&0&2&4\\1&1&-3&-4\end{bmatrix},$$
and both matrices have determinant $-11$, rank $4$, nullity $0$, trace $1$, characteristic polynomial $\lambda^4-\lambda^3-13\lambda^2-16\lambda-11$, and the same eigenvalues (the roots of this polynomial).
