---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701-q96"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.6"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0701"
question_number: 22
question_label: "13.6 Exercise 22"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 714)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Let $S$ be a planar region in three-space, and let $S_{xy}$, $S_{xz}$, and $S_{yz}$ be the projections on the three coordinate planes (Figure 10). Show that

$$[A(S)]^2 = [A(S_{xy})]^2+[A(S_{xz})]^2+[A(S_{yz})]^2$$

## Hint

If $\mathbf{n}=(n_1,n_2,n_3)$ is a unit normal to the plane of $S$, then $A(S_{yz}) = A(S)|n_1|$, $A(S_{xz}) = A(S)|n_2|$, $A(S_{xy}) = A(S)|n_3|$.

## Solution

Let $\mathbf{n}=(n_1,n_2,n_3)$ be a unit normal to the plane containing $S$. Projecting onto a coordinate plane multiplies area by the cosine of the angle between the two planes, that is by the absolute value of the corresponding component of $\mathbf{n}$: $$A(S_{yz}) = A(S)|n_1|, \qquad A(S_{xz}) = A(S)|n_2|, \qquad A(S_{xy}) = A(S)|n_3|.$$ Since $\mathbf{n}$ is a unit vector, $n_1^2+n_2^2+n_3^2=1$, and therefore $$[A(S_{xy})]^2+[A(S_{xz})]^2+[A(S_{yz})]^2 = [A(S)]^2\left(n_3^2+n_2^2+n_1^2\right) = [A(S)]^2.$$
