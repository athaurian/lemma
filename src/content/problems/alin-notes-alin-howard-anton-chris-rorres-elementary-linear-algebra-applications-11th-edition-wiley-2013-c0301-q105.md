---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q105"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 16
question_label: "16"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q105.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 325 / book p. 311)"
rubric_files: []
has_diagram: false
---

## Problem

In each part of Exercises 15–16, the characteristic equation of a matrix $A$ is given. Find the size of the matrix and the possible dimensions of its eigenspaces.

16. (a) $\lambda^3(\lambda^2-5\lambda-6)=0$

(b) $\lambda^3-3\lambda^2+3\lambda-1=0$

## Hint

Factor each polynomial, read off the algebraic multiplicities, and use $1\le\dim E_\lambda\le m$.

## Solution

(a) Since $\lambda^2-5\lambda-6=(\lambda-6)(\lambda+1)$,
$$\lambda^3(\lambda^2-5\lambda-6)=\lambda^3(\lambda-6)(\lambda+1).$$
The degree is $5$, so $A$ is $5\times 5$. The algebraic multiplicities are $3$ for $\lambda=0$, $1$ for $\lambda=6$ and $1$ for $\lambda=-1$. Thus $\dim E_0$ can be $1$, $2$ or $3$, while $\dim E_6=\dim E_{-1}=1$.

(b) $\lambda^3-3\lambda^2+3\lambda-1=(\lambda-1)^3$, so $A$ is $3\times 3$ with a single eigenvalue $\lambda=1$ of algebraic multiplicity $3$. Hence $\dim E_1$ can be $1$, $2$ or $3$.
