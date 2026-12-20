---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.4, Exercise Set 1.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0051-es14"
question_number: 33
question_label: "33"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 64 / book p. 50)"
rubric_files: []
has_diagram: false
---

## Problem

(a) Show that if a square matrix $A$ satisfies the equation $A^2+2A+I=0$, then $A$ must be invertible. What is the inverse?

(b) Show that if $p(x)$ is a polynomial with a nonzero constant term, and if $A$ is a square matrix for which $p(A)=0$, then $A$ is invertible.

## Hint

Rewrite the matrix equation as $A\cdot(\text{something})=I$.

## Solution

(a) From $A^2+2A+I=0$ we get $A^2+2A=-I$, that is, $A(A+2I)=(A+2I)A=-I$. Hence
$$A\cdot\bigl(-(A+2I)\bigr)=\bigl(-(A+2I)\bigr)\cdot A=I,$$
so $A$ is invertible with $A^{-1}=-(A+2I)$.

(b) Write $p(x)=a_0+a_1x+\cdots+a_mx^m$ with $a_0\neq0$. From $p(A)=0$,
$$-a_0I=A(a_1I+a_2A+\cdots+a_mA^{m-1})=(a_1I+a_2A+\cdots+a_mA^{m-1})A.$$
Dividing by $-a_0$ exhibits an inverse for $A$, so $A$ is invertible.
