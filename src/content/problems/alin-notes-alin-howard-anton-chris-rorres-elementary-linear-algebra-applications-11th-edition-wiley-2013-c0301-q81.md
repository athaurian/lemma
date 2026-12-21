---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q81"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 34
question_label: "34"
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

34. Prove: If $\lambda$ is an eigenvalue of $A$, $x$ is a corresponding eigenvector, and $s$ is a scalar, then $\lambda-s$ is an eigenvalue of $A-sI$ and $x$ is a corresponding eigenvector.

## Hint

Compute $(A-sI)x$ using $Ax=\lambda x$.

## Solution

Let $Ax=\lambda x$ with $x\ne 0$. Then

$$(A-sI)x=Ax-(sI)x=\lambda x-sx=(\lambda-s)x.$$

Since $x\ne 0$, this shows that $\lambda-s$ is an eigenvalue of $A-sI$ with corresponding eigenvector $x$.
