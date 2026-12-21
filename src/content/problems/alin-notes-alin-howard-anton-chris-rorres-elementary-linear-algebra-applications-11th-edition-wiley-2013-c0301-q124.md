---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q124"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 35
question_label: "35"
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

35. Prove that similar matrices have the same rank and nullity.

## Hint

Show that multiplication by an invertible matrix preserves the column space dimension, then use rank-nullity.

## Solution

Let $B=P^{-1}AP$ with $P$ invertible.

First note that multiplication by an invertible matrix preserves rank. If $M$ is any matrix and $P$ is invertible, the columns of $MP$ are linear combinations of the columns of $M$, so $\text{Col}(MP)\subseteq\text{Col}(M)$ and $\text{rank}(MP)\le\text{rank}(M)$. Conversely $M=(MP)P^{-1}$, so $\text{rank}(M)\le\text{rank}(MP)$. Hence $\text{rank}(MP)=\text{rank}(M)$. Similarly, for the left multiplication by $P^{-1}$, the rows of $P^{-1}M$ are linear combinations of the rows of $M$, so $\text{rank}(P^{-1}M)\le\text{rank}(M)$, and $M=P(P^{-1}M)$ gives the reverse inequality.

Therefore
$$\text{rank}(B)=\text{rank}(P^{-1}(AP))=\text{rank}(AP)=\text{rank}(A).$$
Since nullity is $n-\text{rank}$ for $n\times n$ matrices,
$$\text{nullity}(B)=n-\text{rank}(B)=n-\text{rank}(A)=\text{nullity}(A).$$
Alternatively, $A\mathbf{x}=0$ if and only if $P^{-1}AP(P^{-1}\mathbf{x})=0$, and $\mathbf{x}\mapsto P^{-1}\mathbf{x}$ is a bijection, which directly gives equal nullities.
