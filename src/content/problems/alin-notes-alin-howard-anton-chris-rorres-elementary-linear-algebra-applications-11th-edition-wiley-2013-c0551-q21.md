---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q21"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 2
question_label: "2"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q21.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 573 / book p. 559)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the transition matrix
$$P = \begin{bmatrix} .2 & .1 & .7 \\ .6 & .4 & .2 \\ .2 & .5 & .1 \end{bmatrix}.$$

(a) Calculate $x^{(1)}$, $x^{(2)}$, and $x^{(3)}$ to three decimal places if
$$x^{(0)} = \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix}.$$

(b) State why $P$ is regular and find its steady-state vector.

## Hint

For regularity look at $P^2$ and check that every entry is positive. For the steady state solve $(I - P)q = 0$ with $q_1 + q_2 + q_3 = 1$.

## Solution

(a) Starting from $x^{(0)} = (0, 0, 1)$,
$$x^{(1)} = Px^{(0)} = \begin{bmatrix} .7 \\ .2 \\ .1 \end{bmatrix}, \qquad x^{(2)} = \begin{bmatrix} .23 \\ .52 \\ .25 \end{bmatrix}, \qquad x^{(3)} = \begin{bmatrix} .273 \\ .396 \\ .331 \end{bmatrix}.$$

(b) Since
$$P^2 = \begin{bmatrix} .24 & .41 & .23 \\ .40 & .32 & .52 \\ .36 & .27 & .25 \end{bmatrix}$$
has all positive entries, $P$ is regular. Solving $(I - P)q = 0$ gives
$$q = \begin{bmatrix} 11/36 \\ 29/72 \\ 7/24 \end{bmatrix} \approx \begin{bmatrix} .306 \\ .403 \\ .292 \end{bmatrix},$$
and the iterates in (a) are converging to this vector.
