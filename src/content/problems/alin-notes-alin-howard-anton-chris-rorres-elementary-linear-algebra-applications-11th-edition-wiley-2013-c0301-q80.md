---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q80"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 33
question_label: "33"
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

33. Prove: If $\lambda$ is an eigenvalue of an invertible matrix $A$ and $x$ is a corresponding eigenvector, then $1/\lambda$ is an eigenvalue of $A^{-1}$ and $x$ is a corresponding eigenvector.

## Hint

Multiply $Ax=\lambda x$ on the left by $A^{-1}$ and check that $\lambda\ne 0$.

## Solution

Since $Ax=\lambda x$ with $x\ne 0$, we have

$$A^{-1}(Ax)=A^{-1}(\lambda x).$$

The left side is $x$, and the right side is $\lambda A^{-1}x$. Hence

$$x=\lambda A^{-1}x.$$

The scalar $\lambda$ is nonzero: if $\lambda=0$, then $Ax=0$ with $x\ne 0$, which would make $A$ singular, contradicting invertibility. Dividing by $\lambda$,

$$A^{-1}x=\frac{1}{\lambda}x.$$

Since $x\ne 0$, this says that $1/\lambda$ is an eigenvalue of $A^{-1}$ with corresponding eigenvector $x$.
