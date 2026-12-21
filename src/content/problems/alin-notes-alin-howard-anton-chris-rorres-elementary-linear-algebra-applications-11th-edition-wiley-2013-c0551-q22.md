---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 3
question_label: "3"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-systems"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q22.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 573 / book p. 559)"
rubric_files: []
has_diagram: false
---

## Problem

Find the steady-state vectors of the following regular transition matrices:

(a) $\begin{bmatrix} 1/3 & 3/4 \\ 2/3 & 1/4 \end{bmatrix}$

(b) $\begin{bmatrix} .81 & .26 \\ .19 & .74 \end{bmatrix}$

(c) $\begin{bmatrix} 1/3 & 1/2 & 0 \\ 1/3 & 0 & 1/4 \\ 1/3 & 1/2 & 3/4 \end{bmatrix}$

## Hint

In each case solve $(I - P)q = 0$ and normalize so that the entries sum to 1.

## Solution

(a) $(I - P)q = 0$ gives $\frac{2}{3}q_1 = \frac{3}{4}q_2$, so $q_1 = \frac{9}{8}q_2$. With $q_1 + q_2 = 1$,
$$q = \begin{bmatrix} 9/17 \\ 8/17 \end{bmatrix} \approx \begin{bmatrix} .529 \\ .471 \end{bmatrix}.$$

(b) Here $.19q_1 = .26q_2$, so $q_1 = \frac{26}{19}q_2$. With $q_1 + q_2 = 1$,
$$q = \begin{bmatrix} 26/45 \\ 19/45 \end{bmatrix} \approx \begin{bmatrix} .578 \\ .422 \end{bmatrix}.$$

(c) The equations are
$$\frac{2}{3}q_1 - \frac{1}{2}q_2 = 0, \qquad -\frac{1}{3}q_1 + q_2 - \frac{1}{4}q_3 = 0, \qquad -\frac{1}{3}q_1 - \frac{1}{2}q_2 + \frac{1}{4}q_3 = 0,$$
so $q_2 = \frac{4}{3}q_1$, and the third equation gives $q_3 = 3q_2 = 4q_1$. Normalizing,
$$q = \begin{bmatrix} 3/19 \\ 4/19 \\ 12/19 \end{bmatrix} \approx \begin{bmatrix} .158 \\ .211 \\ .632 \end{bmatrix}.$$
