---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q24"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 5.5, Exercise Set 5.5"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es55"
question_number: 24
question_label: "T1"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q24.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 356 / book p. 342)"
rubric_files: []
references:
  - kind: example
    label: "Example 4"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 350
  - kind: example
    label: "Example 9"
    source: "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf"
    page: 353
has_diagram: false
---

## Problem

In Examples 4 and 9 we considered the Markov chain with transition matrix $P$ and initial state vector $\mathbf{x}(0)$ where
$$P = \begin{bmatrix} 0.5 & 0.4 & 0.6 \\ 0.2 & 0.2 & 0.3 \\ 0.3 & 0.4 & 0.1 \end{bmatrix} \quad \text{and} \quad \mathbf{x}(0) = \begin{bmatrix} 0 \\ 1 \\ 0 \end{bmatrix}.$$

(a) Confirm the numerical values of $\mathbf{x}(1), \mathbf{x}(2), \ldots, \mathbf{x}(6)$ obtained in Example 4 using the method given in that example.

(b) As guaranteed by part (c) of Theorem 5.5.1, confirm that the sequence $P, P^2, P^3, \ldots, P^k, \ldots$ converges to the matrix $Q$ each of whose column vectors is the steady-state vector $\mathbf{q}$ obtained in Example 9.

## Hint

Iterate $\mathbf{x}(k+1) = P\mathbf{x}(k)$ for part (a), and compute the steady-state vector from $(I - P)\mathbf{q} = \mathbf{0}$ and compare with high powers of $P$ for part (b).

## Solution

(a) Using $\mathbf{x}(k+1) = P\mathbf{x}(k)$:
$$\mathbf{x}(1) = \begin{bmatrix} 0.400 \\ 0.200 \\ 0.400 \end{bmatrix}, \quad \mathbf{x}(2) = \begin{bmatrix} 0.520 \\ 0.240 \\ 0.240 \end{bmatrix}, \quad \mathbf{x}(3) = \begin{bmatrix} 0.500 \\ 0.224 \\ 0.276 \end{bmatrix},$$
$$\mathbf{x}(4) = \begin{bmatrix} 0.5052 \\ 0.2276 \\ 0.2672 \end{bmatrix}, \quad \mathbf{x}(5) = \begin{bmatrix} 0.50396 \\ 0.22672 \\ 0.26932 \end{bmatrix}, \quad \mathbf{x}(6) = \begin{bmatrix} 0.50426 \\ 0.226932 \\ 0.268808 \end{bmatrix}.$$
Rounded to three decimals these are $\begin{bmatrix} 0.400 \\ 0.200 \\ 0.400 \end{bmatrix}$, $\begin{bmatrix} 0.520 \\ 0.240 \\ 0.240 \end{bmatrix}$, $\begin{bmatrix} 0.500 \\ 0.224 \\ 0.276 \end{bmatrix}$, $\begin{bmatrix} 0.505 \\ 0.228 \\ 0.267 \end{bmatrix}$, $\begin{bmatrix} 0.504 \\ 0.227 \\ 0.269 \end{bmatrix}$, $\begin{bmatrix} 0.504 \\ 0.227 \\ 0.269 \end{bmatrix}$, which match Example 4.

(b) Solving $(I - P)\mathbf{q} = \mathbf{0}$ with $q_1 + q_2 + q_3 = 1$ gives
$$\mathbf{q} = \begin{bmatrix} 60/119 \\ 27/119 \\ 32/119 \end{bmatrix} \approx \begin{bmatrix} 0.5042 \\ 0.2269 \\ 0.2689 \end{bmatrix},$$
which is the vector obtained in Example 9. For example,
$$P^{10} \approx \begin{bmatrix} 0.5042 & 0.5042 & 0.5042 \\ 0.2269 & 0.2269 & 0.2269 \\ 0.2689 & 0.2689 & 0.2689 \end{bmatrix},$$
so the columns of $P^k$ approach $\mathbf{q}$ and $P^k$ converges to $Q = [\mathbf{q}\ \mathbf{q}\ \mathbf{q}]$, as guaranteed by Theorem 5.5.1(c).
