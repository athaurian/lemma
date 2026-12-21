---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q23"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 10.4, Exercise Set 10.4"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-es104"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0551-q23.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 573 / book p. 559)"
rubric_files: []
has_diagram: false
---

## Problem

Let $P$ be the transition matrix
$$P = \begin{bmatrix} 1/2 & 0 \\ 1/2 & 1 \end{bmatrix}.$$

(a) Show that $P$ is not regular.

(b) Show that as $n$ increases, $P^n x^{(0)}$ approaches $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$ for any initial state vector $x^{(0)}$.

(c) What conclusion of Theorem 10.4.3 is not valid for the steady state of this transition matrix?

## Hint

Compute $P^n$ and notice that the upper-right entry never becomes positive.

## Solution

(a) By induction,
$$P^n = \begin{bmatrix} (1/2)^n & 0 \\ 1 - (1/2)^n & 1 \end{bmatrix}.$$
The $(1,2)$ entry is $0$ for every $n$, so no power of $P$ has all positive entries, and $P$ is not regular.

(b) If $x^{(0)} = \begin{bmatrix} x_1 \\ x_2 \end{bmatrix}$ is a probability vector, then
$$P^n x^{(0)} = \begin{bmatrix} (1/2)^n x_1 \\ (1 - (1/2)^n)x_1 + x_2 \end{bmatrix} \to \begin{bmatrix} 0 \\ x_1 + x_2 \end{bmatrix} = \begin{bmatrix} 0 \\ 1 \end{bmatrix}.$$

(c) Theorem 10.4.3 claims that the limit vector $q$ has all entries positive. Here the limit is $\begin{bmatrix} 0 \\ 1 \end{bmatrix}$, whose first entry is zero. The theorem's hypothesis that $P$ be regular fails, so its conclusion need not hold.
