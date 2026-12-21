---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q14"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 14
question_label: "14"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q14.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

In a laboratory experiment, a mouse can choose one of two food types each day, type I or type II. Records show that if the mouse chooses type I on a given day, then there is a 75% chance that it will choose type I the next day, and if it chooses type II on one day, then there is a 50% chance that it will choose type II the next day.

(a) Find a transition matrix for this phenomenon.

(b) If the mouse chooses type I today, what is the probability that it will choose type I two days from now?

(c) If the mouse chooses type II today, what is the probability that it will choose type II three days from now?

(d) If there is a 10% chance that the mouse will choose type I today, what is the probability that it will choose type I tomorrow?

## Hint

Build the transition matrix with states I and II, then use powers of the matrix for several days and multiply by the initial vector for part (d).

## Solution

(a) Order the states as type I, type II. From type I the next choice is type I with probability $0.75$ and type II with probability $0.25$. From type II the next choice is type I with probability $0.5$ and type II with probability $0.5$. Hence
$$P = \begin{bmatrix} 0.75 & 0.5 \\ 0.25 & 0.5 \end{bmatrix} = \begin{bmatrix} 3/4 & 1/2 \\ 1/4 & 1/2 \end{bmatrix}.$$

(b) The probability of type I two days from now, given type I today, is the $(1,1)$ entry of $P^2$:
$$P^2 = \begin{bmatrix} 11/16 & 5/8 \\ 5/16 & 3/8 \end{bmatrix}, \qquad (P^2)_{11} = \frac{11}{16} = 0.6875.$$

(c) The probability of type II three days from now, given type II today, is the $(2,2)$ entry of $P^3$:
$$P^3 = \begin{bmatrix} 43/64 & 21/32 \\ 21/64 & 11/32 \end{bmatrix}, \qquad (P^3)_{22} = \frac{11}{32} = 0.34375.$$

(d) With initial vector $\begin{bmatrix} 0.1 \\ 0.9 \end{bmatrix}$,
$$P\begin{bmatrix} 0.1 \\ 0.9 \end{bmatrix} = \begin{bmatrix} 0.1(0.75) + 0.9(0.5) \\ 0.1(0.25) + 0.9(0.5) \end{bmatrix} = \begin{bmatrix} 0.525 \\ 0.475 \end{bmatrix},$$
so the probability that it will choose type I tomorrow is $0.525 = 21/40$.
