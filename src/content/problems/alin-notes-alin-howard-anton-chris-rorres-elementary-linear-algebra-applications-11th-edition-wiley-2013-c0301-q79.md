---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q79"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 32
question_label: "32"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 3
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

32. Prove: If $a$, $b$, $c$, and $d$ are integers such that $a+b=c+d$, then

$$A=\begin{bmatrix}a&b\\c&d\end{bmatrix}$$

has integer eigenvalues.

## Hint

Show that the discriminant $(a-d)^2+4bc$ of Exercise 29 is a perfect square.

## Solution

From $a+b=c+d$ we get $d=a+b-c$, hence

$$a-d=a-(a+b-c)=c-b.$$

The discriminant appearing in the eigenvalue formula of Exercise 29 is therefore

$$(a-d)^2+4bc=(c-b)^2+4bc=b^2-2bc+c^2+4bc=(b+c)^2.$$

So

$$\lambda=\tfrac12\left[(a+d)\pm\sqrt{(b+c)^2}\right]=\tfrac12\left[(a+d)\pm(b+c)\right].$$

Using $d=a+b-c$, that is $a+d=2a+b-c$, the two values are

$$\lambda_1=\tfrac12(2a+b-c+b+c)=a+b,\qquad \lambda_2=\tfrac12(2a+b-c-b-c)=a-c.$$

Since $a$, $b$ and $c$ are integers, both eigenvalues $a+b$ and $a-c$ are integers.
