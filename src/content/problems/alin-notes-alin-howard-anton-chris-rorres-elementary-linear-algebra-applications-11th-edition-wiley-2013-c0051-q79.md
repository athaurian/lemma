---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 47
question_label: "47"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 65 / book p. 51)"
rubric_files: []
has_diagram: false
---

## Problem

Show that if $A$ is a square matrix such that $A^k=0$ for some positive integer $k$, then the matrix $I-A$ is invertible and
$$(I-A)^{-1}=I+A+A^2+\cdots+A^{k-1}$$

## Hint

Multiply $I+A+\cdots+A^{k-1}$ by $I-A$ in both orders.

## Solution

Let $S=I+A+A^2+\cdots+A^{k-1}$. Then
$$(I-A)S=(I+A+\cdots+A^{k-1})-(A+A^2+\cdots+A^k)=I-A^k=I,$$
and similarly $S(I-A)=I$ because powers of $A$ commute. Hence $I-A$ is invertible with inverse $S$.
