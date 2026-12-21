---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q111"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex72"
question_number: 21
question_label: "21"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 430 / book p. 416)"
rubric_files: []
has_diagram: false
---

## Problem

21. Let $A$ be a diagonalizable matrix with the property that eigenvectors corresponding to distinct eigenvalues are orthogonal. Must $A$ be symmetric? Explain your reasoning.

## Hint

Diagonalizability means the eigenspaces span the whole space. If they are mutually orthogonal, choose orthonormal bases in each eigenspace.

## Solution

Yes. Since $A$ is diagonalizable, $R^n$ is the direct sum of its eigenspaces. Distinct eigenspaces are orthogonal by hypothesis, and within each eigenspace we can choose an orthonormal basis (any basis can be orthonormalized by Gram-Schmidt). The union of these bases is an orthonormal set of $n$ eigenvectors of $A$. By Theorem 7.2.1, a matrix with an orthonormal set of $n$ eigenvectors is symmetric. Hence $A$ must be symmetric.
