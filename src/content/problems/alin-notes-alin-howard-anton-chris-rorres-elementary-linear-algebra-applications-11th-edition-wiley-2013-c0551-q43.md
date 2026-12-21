---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q43"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.6, Exercise Set 10.6"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es106"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "matrix-algebra"
proposed_topics:
  - "game-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q43.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 592 / book p. 578)"
rubric_files: []
has_diagram: false
---

## Problem

4. For the $2 \times 2$ games with the following payoff matrices, find optimal strategies for the two players, and find the values of the games.

(a) $\begin{bmatrix} 6 & 3 \\ -1 & 4 \end{bmatrix}$

(b) $\begin{bmatrix} 40 & 20 \\ -10 & 30 \end{bmatrix}$

(c) $\begin{bmatrix} 3 & 7 \\ -5 & 4 \end{bmatrix}$

(d) $\begin{bmatrix} 3 & 5 \\ 5 & 2 \end{bmatrix}$

(e) $\begin{bmatrix} 7 & -3 \\ -5 & -2 \end{bmatrix}$

## Hint

First look for a saddle point. If there is none, use Theorem 10.6.2: with $D = a_{11} + a_{22} - a_{12} - a_{21}$, $p^* = \frac{1}{D}(a_{22} - a_{21}, a_{11} - a_{12})$, $q^* = \frac{1}{D}(a_{22} - a_{12}, a_{11} - a_{21})$, and $v = \frac{a_{11}a_{22} - a_{12}a_{21}}{D}$.

## Solution

(a) No saddle point. $D = 6 + 4 - 3 + 1 = 8$, so
$$p^* = (5/8, 3/8), \qquad q^* = (1/8, 7/8), \qquad v = \frac{24 + 3}{8} = \frac{27}{8}.$$

(b) No saddle point. $D = 40 + 30 - 20 + 10 = 60$, so
$$p^* = (2/3, 1/3), \qquad q^* = (1/6, 5/6), \qquad v = \frac{1200 + 200}{60} = \frac{70}{3}.$$

(c) $a_{11} = 3$ is the smallest entry of row 1 and the largest of column 1, so it is a saddle point. Value $3$, with $p^* = (1,0)$ and $q^* = (1,0)$.

(d) No saddle point. $D = 3 + 2 - 5 - 5 = -5$, so
$$p^* = (3/5, 2/5), \qquad q^* = (3/5, 2/5), \qquad v = \frac{6 - 25}{-5} = \frac{19}{5}.$$

(e) No saddle point. $D = 7 - 2 + 3 + 5 = 13$, so
$$p^* = (3/13, 10/13), \qquad q^* = (1/13, 12/13), \qquad v = \frac{-14 - 15}{13} = -\frac{29}{13}.$$
