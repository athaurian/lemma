---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q186"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.4 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex74"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q186.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 450 / book p. 436)"
rubric_files: []
has_diagram: false
---

## Problem

21. Suppose that $A$ is an $n \times n$ symmetric matrix and
$$q(\mathbf{x}) = \mathbf{x}^TA\mathbf{x}$$
where $\mathbf{x}$ is a vector in $R^n$ that is expressed in column form. What can you say about the value of $q$ if $\mathbf{x}$ is a unit eigenvector corresponding to an eigenvalue $\lambda$ of $A$?

## Hint

Substitute $A\mathbf{x} = \lambda\mathbf{x}$.

## Solution

If $\mathbf{x}$ is a unit eigenvector with eigenvalue $\lambda$, then
$$q(\mathbf{x}) = \mathbf{x}^TA\mathbf{x} = \mathbf{x}^T(\lambda\mathbf{x}) = \lambda\,\mathbf{x}^T\mathbf{x} = \lambda.$$
So $q$ equals the corresponding eigenvalue.
