---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q104"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 15
question_label: "15"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q104.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 15–16, the characteristic equation of a matrix $A$ is given. Find the size of the matrix and the possible dimensions of its eigenspaces.

15. (a) $(\lambda-1)(\lambda+3)(\lambda-5)=0$

(b) $\lambda^2(\lambda-1)(\lambda-2)^3=0$

## Hint

The size of $A$ is the degree of the characteristic polynomial, and the eigenspace of an eigenvalue of algebraic multiplicity $m$ has dimension between $1$ and $m$.

## Solution

For an eigenvalue $\lambda$ of algebraic multiplicity $m$, the geometric multiplicity satisfies $1\le\dim E_\lambda\le m$, and every value in that range can occur.

(a) The polynomial has degree $3$, so $A$ is $3\times 3$. The eigenvalues $1$, $-3$ and $5$ each have algebraic multiplicity $1$, so each eigenspace has dimension exactly $1$. The only possible dimensions are $1,1,1$.

(b) The polynomial has degree $6$, so $A$ is $6\times 6$. The algebraic multiplicities are $2$ for $\lambda=0$, $1$ for $\lambda=1$ and $3$ for $\lambda=2$. Hence $\dim E_0$ can be $1$ or $2$, $\dim E_1=1$, and $\dim E_2$ can be $1$, $2$ or $3$. Any combination of these choices can occur.

