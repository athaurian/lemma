---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 13
question_label: "13"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 355 / book p. 341)"
rubric_files: []
has_diagram: false
---

## Problem

On a given day the air quality in a certain city is either good or bad. Records show that when the air quality is good on one day, then there is a 95% chance that it will be good the next day, and when the air quality is bad on one day, then there is a 45% chance that it will be bad the next day.

(a) Find a transition matrix for this phenomenon.

(b) If the air quality is good today, what is the probability that it will be good two days from now?

(c) If the air quality is bad today, what is the probability that it will be bad three days from now?

(d) If there is a 20% chance that the air quality will be good today, what is the probability that it will be good tomorrow?

## Hint

Build the transition matrix with states good and bad, then use powers of the matrix for several days and multiply by the initial vector for part (d).

## Solution

(a) Order the states as good, bad. From good the next day is good with probability $0.95$ and bad with probability $0.05$. From bad the next day is good with probability $0.55$ and bad with probability $0.45$. Hence
$$P = \begin{bmatrix} 0.95 & 0.55 \\ 0.05 & 0.45 \end{bmatrix}.$$

(b) The probability of good two days from now, given good today, is the $(1,1)$ entry of $P^2$:
$$P^2 = \begin{bmatrix} 0.93 & 0.77 \\ 0.07 & 0.23 \end{bmatrix}, \qquad (P^2)_{11} = 0.93.$$

(c) The probability of bad three days from now, given bad today, is the $(2,2)$ entry of $P^3$:
$$P^3 = \begin{bmatrix} 0.922 & 0.858 \\ 0.078 & 0.142 \end{bmatrix}, \qquad (P^3)_{22} = 0.142.$$

(d) With initial vector $\begin{bmatrix} 0.2 \\ 0.8 \end{bmatrix}$,
$$P\begin{bmatrix} 0.2 \\ 0.8 \end{bmatrix} = \begin{bmatrix} 0.2(0.95) + 0.8(0.55) \\ 0.2(0.05) + 0.8(0.45) \end{bmatrix} = \begin{bmatrix} 0.63 \\ 0.37 \end{bmatrix},$$
so the probability that it will be good tomorrow is $0.63$.
