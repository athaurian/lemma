---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q20"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 1
question_label: "1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q20.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 573 / book p. 559)"
rubric_files: []
has_diagram: false
---

## Problem

Consider the transition matrix
$$P = \begin{bmatrix} .4 & .5 \\ .6 & .5 \end{bmatrix}.$$

(a) Calculate $x^{(n)}$ for $n = 1, 2, 3, 4, 5$ if $x^{(0)} = \begin{bmatrix} 1 \\ 0 \end{bmatrix}$.

(b) State why $P$ is regular and find its steady-state vector.

## Hint

Iterate $x^{(n)} = Px^{(n-1)}$. For the steady state solve $(I - P)q = 0$ together with $q_1 + q_2 = 1$.

## Solution

(a) Multiplying repeatedly by $P$,
$$\begin{aligned} x^{(1)} &= \begin{bmatrix} 2/5 \\ 3/5 \end{bmatrix}, & x^{(2)} &= \begin{bmatrix} 23/50 \\ 27/50 \end{bmatrix}, & x^{(3)} &= \begin{bmatrix} 227/500 \\ 273/500 \end{bmatrix}, \\ x^{(4)} &= \begin{bmatrix} 2273/5000 \\ 2727/5000 \end{bmatrix}, & x^{(5)} &= \begin{bmatrix} 22727/50000 \\ 27273/50000 \end{bmatrix}. \end{aligned}$$

(b) $P$ has all positive entries, so it is regular (take $m = 1$). For the steady state,
$$(I - P)q = \begin{bmatrix} .6 & -.5 \\ -.6 & .5 \end{bmatrix}\begin{bmatrix} q_1 \\ q_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 0 \end{bmatrix},$$
so $6q_1 = 5q_2$. With $q_1 + q_2 = 1$ this gives $q_1 = \frac{5}{11}$ and $q_2 = \frac{6}{11}$, that is,
$$q = \begin{bmatrix} 5/11 \\ 6/11 \end{bmatrix} \approx \begin{bmatrix} .4545 \\ .5455 \end{bmatrix}.$$
This is exactly the limit toward which the vectors in (a) are converging.
