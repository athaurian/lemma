---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q19"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 5.5 (Dynamical Systems and Markov Chains)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 19
question_label: "5.5 Exercise 19"
points: null
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 352 / book p. 338)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

If $P$ is a regular stochastic matrix with steady-state vector $q$, what can you say about the sequence of products

$$Pq, \quad P^2q, \quad P^3q, \ldots, \quad P^kq, \ldots$$

as $k \to \infty$?

## Hint

Use the defining property of a steady-state vector, $Pq = q$.

## Solution

Since $Pq = q$, multiplying by $P$ repeatedly gives $P^2q = P(Pq) = Pq = q$, and in general $P^kq = q$ for every $k \ge 1$. The sequence is therefore constant, equal to $q$ for every $k$, and its limit as $k \to \infty$ is $q$.

