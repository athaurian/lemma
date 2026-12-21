---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q82"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 35
question_label: "35"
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

35. Prove: If $\lambda$ is an eigenvalue of $A$ and $x$ is a corresponding eigenvector, then $s\lambda$ is an eigenvalue of $sA$ for every scalar $s$ and $x$ is a corresponding eigenvector.

## Hint

Compute $(sA)x$.

## Solution

Let $Ax=\lambda x$ with $x\ne 0$. For any scalar $s$,

$$(sA)x=s(Ax)=s(\lambda x)=(s\lambda)x.$$

Since $x\ne 0$, this shows that $s\lambda$ is an eigenvalue of $sA$ with corresponding eigenvector $x$. (When $s=0$ this says $0$ is an eigenvalue of the zero matrix, which is true.)
