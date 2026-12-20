---
id: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018-q18"
course: "alin"
academic_year: "2018/2019"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Review Topik Bahasan Aljabar Linear (11 Desember 2018)"
paper_slug: "alin-quiz-npc-soal-pemicu-review-alin-11-des-2018"
question_number: 18
question_label: "18"
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Kuis/Kuis random versi lama/Soal Pemicu Review Alin 11 Des 2018.pdf (p. 2)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "No year or term line is printed; 2018/2019 and Odd are inferred from the printed date 11 Desember 2018."
  - "The source prints 'Coll([T])'; the statement keeps it verbatim."
---

## Problem

$T$ adalah operator linear dari $\mathbb{R}^n$ ke $\mathbb{R}^n$ dan rank($T$) = $n$, tentukan

a. Apakah $[T]$ mempunyai inverse?
b. Bagaimana nilai-nilai eigen dengan $[T]$?
c. Kernel($T$) dan Null($[T]$)
d. Range($T$)
e. Coll($[T]$)

## Hint

Rank $n$ for an $n \times n$ matrix means full rank. Use invertibility and rank-nullity.

## Solution

$T: \mathbb{R}^n \to \mathbb{R}^n$ has an $n \times n$ standard matrix $[T]$, and $\operatorname{rank}(T) = n$ means $\operatorname{rank}([T]) = n$: the matrix is of full rank.

**a.** Yes. A square matrix of full rank is invertible, so $[T]$ has an inverse. Equivalently, $T$ is an isomorphism of $\mathbb{R}^n$.

**b.** Since $[T]$ is invertible, $\det([T]) \neq 0$, so $\lambda = 0$ is not an eigenvalue: every eigenvalue of $[T]$ is nonzero. Nothing more can be concluded from the rank alone (the eigenvalues may be real or complex, repeated or distinct, as long as none is zero).

**c.** By rank-nullity, $\operatorname{nullity}(T) = n - \operatorname{rank}(T) = n - n = 0$, hence

$$\operatorname{Kernel}(T) = \{\mathbf{0}\}, \qquad \operatorname{Null}([T]) = \{\mathbf{0}\}.$$

**d.** $\dim \operatorname{Range}(T) = \operatorname{rank}(T) = n$, and $\operatorname{Range}(T) \subseteq \mathbb{R}^n$, so

$$\operatorname{Range}(T) = \mathbb{R}^n.$$

**e.** The column space of $[T]$ equals the range of $T$, so

$$\operatorname{Col}([T]) = \mathbb{R}^n.$$