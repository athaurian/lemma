---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q116"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 27
question_label: "27"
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

27. Suppose that the characteristic polynomial of some matrix $A$ is found to be $p(\lambda)=(\lambda-1)(\lambda-3)^2(\lambda-4)^3$. In each part, answer the question and explain your reasoning.

(a) What can you say about the dimensions of the eigenspaces of $A$?

(b) What can you say about the dimensions of the eigenspaces if you know that $A$ is diagonalizable?

(c) If $\{v_1,v_2,v_3\}$ is a linearly independent set of eigenvectors of $A$, all of which correspond to the same eigenvalue of $A$, what can you say about that eigenvalue?

## Hint

For each eigenvalue, the eigenspace dimension lies between $1$ and its algebraic multiplicity, and equality holds for all eigenvalues exactly when $A$ is diagonalizable.

## Solution

The matrix $A$ is $6\times 6$, with eigenvalues $1$ (algebraic multiplicity $1$), $3$ (algebraic multiplicity $2$) and $4$ (algebraic multiplicity $3$).

(a) For every eigenvalue $\lambda$, $1\le\dim E_\lambda\le$ algebraic multiplicity. Hence
$$\dim E_1=1,\qquad 1\le\dim E_3\le 2,\qquad 1\le\dim E_4\le 3.$$

(b) If $A$ is diagonalizable, the geometric multiplicity equals the algebraic multiplicity for each eigenvalue, so
$$\dim E_1=1,\qquad \dim E_3=2,\qquad \dim E_4=3,$$
and these dimensions add up to $6$.

(c) Three linearly independent eigenvectors with the same eigenvalue $\lambda$ mean $\dim E_\lambda\ge 3$, hence the algebraic multiplicity of $\lambda$ is at least $3$. Among $1$, $3$ and $4$, only $4$ has algebraic multiplicity $3$. Therefore $\lambda=4$, and in that case $\dim E_4=3$.
