---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.1, Exercise Set 5.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-es51"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0301-q71.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 315 / book p. 301)"
rubric_files: []
has_diagram: false
---

## Problem

Find $\det(A)$ given that $A$ has $p(\lambda)$ as its characteristic polynomial.

24. (a) $p(\lambda)=\lambda^3-2\lambda^2+\lambda+5$
(b) $p(\lambda)=\lambda^4-\lambda^3+7$

[Hint: See the proof of Theorem 5.1.4.]

## Hint

Evaluate the characteristic polynomial at $\lambda=0$ and use $\det(\lambda I-A)=p(\lambda)$.

## Solution

By definition $p(\lambda)=\det(\lambda I-A)$. Setting $\lambda=0$ gives

$$p(0)=\det(-A)=(-1)^n\det(A),$$

where $n$ is the size of $A$. Hence

$$\det(A)=(-1)^n p(0)=(-1)^n\cdot(\text{constant term of }p).$$

(a) Here $n=3$ and $p(0)=5$, so $\det(A)=(-1)^3\cdot 5=-5$.

(b) Here $n=4$ and $p(0)=7$, so $\det(A)=(-1)^4\cdot 7=7$.
