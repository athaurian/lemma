---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q115"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.2, Exercise Set 5.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es52"
question_number: 26
question_label: "26"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 326 / book p. 312)"
rubric_files: []
has_diagram: false
---

## Problem

26. (a) Is it possible for an $n\times n$ matrix to be similar to itself? Justify your answer.

(b) What can you say about an $n\times n$ matrix that is similar to $0_{n\times n}$? Justify your answer.

(c) Is is possible for a nonsingular matrix to be similar to a singular matrix? Justify your answer.

## Hint

Use the definition $B=P^{-1}AP$ and the fact that similarity preserves the determinant.

## Solution

(a) Yes. Every matrix is similar to itself, since $A=I^{-1}AI$ and the identity matrix is invertible.

(b) If $A$ is similar to $0_{n\times n}$, then $A=P^{-1}0_{n\times n}P=0_{n\times n}$. So the only matrix similar to the zero matrix is the zero matrix itself.

(c) No. If $A$ is nonsingular and $S=P^{-1}AP$, then
$$\det S=\det(P^{-1})\det A\det P=\det A\ne 0,$$
so $S$ is also nonsingular. Hence a nonsingular matrix cannot be similar to a singular one.
